import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete California History-Social Science Standards for grades K-12
// Source: https://www.cde.ca.gov/be/st/ss/documents/histsocscistnd.pdf
const CALIFORNIA_STANDARDS = [
  // Kindergarten - Learning and Working Now and Long Ago
  { standard_id: "K.1", grade: 0, title: "Learning and Working Now and Long Ago", description: "Students understand that being a good citizen involves acting in certain ways." },
  { standard_id: "K.2", grade: 0, title: "Conflict Resolution", description: "Students recognize national and state symbols and icons such as the national and state flags, the bald eagle, and the Statue of Liberty." },
  { standard_id: "K.3", grade: 0, title: "Connecting Past and Present", description: "Students match simple descriptions of work that people do and the names of related jobs at the school, in the local community, and from historical accounts." },
  { standard_id: "K.4", grade: 0, title: "Comparing Past and Present", description: "Students compare and contrast the locations of people, places, and environments and describe their characteristics." },
  { standard_id: "K.5", grade: 0, title: "Understanding Economics", description: "Students put events in temporal order using a calendar, placing days, weeks, and months in proper order." },
  { standard_id: "K.6", grade: 0, title: "Maps and Locations", description: "Students understand that history relates to events, people, and places of other times." },

  // Grade 1 - A Child's Place in Time and Space
  { standard_id: "1.1", grade: 1, title: "Rights and Responsibilities", description: "Students describe the rights and individual responsibilities of citizenship." },
  { standard_id: "1.2", grade: 1, title: "National Symbols", description: "Students compare and contrast the absolute and relative locations of places and people and describe the physical and/or human characteristics of places." },
  { standard_id: "1.3", grade: 1, title: "Family and Community History", description: "Students know and understand the symbols, icons, and traditions of the United States that provide continuity and a sense of community across time." },
  { standard_id: "1.4", grade: 1, title: "Comparing Historical Lives", description: "Students compare and contrast everyday life in different times and places around the world and recognize that some aspects of people, places, and things change over time while others stay the same." },
  { standard_id: "1.5", grade: 1, title: "Reading Maps and Globes", description: "Students describe the human characteristics of familiar places and the varied backgrounds of American citizens and residents in those places." },
  { standard_id: "1.6", grade: 1, title: "Goods and Services", description: "Students understand basic economic concepts and the role of individual choice in a free-market economy." },

  // Grade 2 - People Who Make a Difference
  { standard_id: "2.1", grade: 2, title: "Local Government", description: "Students differentiate between things that happened long ago and things that happened yesterday." },
  { standard_id: "2.2", grade: 2, title: "Mapping Communities", description: "Students demonstrate map skills by describing the absolute and relative locations of people, places, and environments." },
  { standard_id: "2.3", grade: 2, title: "Understanding Economics", description: "Students explain governmental institutions and practices in the United States and other countries." },
  { standard_id: "2.4", grade: 2, title: "People Who Made a Difference", description: "Students understand basic economic concepts and their individual roles in the economy and demonstrate basic economic reasoning skills." },
  { standard_id: "2.5", grade: 2, title: "Cooperation and Conflict Resolution", description: "Students understand the importance of individual action and character and explain how heroes from long ago and the recent past have made a difference in others' lives." },

  // Grade 3 - Continuity and Change
  { standard_id: "3.1", grade: 3, title: "Physical and Human Geography", description: "Students describe the physical and human geography and use maps, tables, graphs, photographs, and charts to organize information about people, places, and environments in a spatial context." },
  { standard_id: "3.2", grade: 3, title: "American Indians of the Region", description: "Students describe the American Indian nations in their local region long ago and in the recent past." },
  { standard_id: "3.3", grade: 3, title: "Local History", description: "Students draw from historical and community resources to organize the sequence of local historical events and describe how each period of settlement left its mark on the land." },
  { standard_id: "3.4", grade: 3, title: "Rules, Laws, and Government", description: "Students understand the role of rules and laws in our daily lives and the basic structure of the U.S. government." },
  { standard_id: "3.5", grade: 3, title: "Economics and Resources", description: "Students demonstrate basic economic reasoning skills and an understanding of the economy of the local region." },

  // Grade 4 - California: A Changing State
  { standard_id: "4.1", grade: 4, title: "Physical Geography of California", description: "Students demonstrate an understanding of the physical and human geographic features that define places and regions in California." },
  { standard_id: "4.2", grade: 4, title: "Pre-Columbian California", description: "Students describe the social, political, cultural, and economic life and interactions among people of California from the pre-Columbian societies to the Spanish mission and Mexican rancho periods." },
  { standard_id: "4.3", grade: 4, title: "Spanish and Mexican Periods", description: "Students explain the economic, social, and political life in California from the establishment of the Bear Flag Republic through the Mexican-American War, the Gold Rush, and the granting of statehood." },
  { standard_id: "4.4", grade: 4, title: "Gold Rush and Statehood", description: "Students explain how California became an agricultural and industrial power, tracing the transformation of the California economy and its political and cultural development since the 1850s." },
  { standard_id: "4.5", grade: 4, title: "California Government", description: "Students understand the structures, functions, and powers of the local, state, and federal governments as described in the U.S. Constitution." },

  // Grade 5 - United States History and Geography: Making a New Nation
  { standard_id: "5.1", grade: 5, title: "Early Explorers", description: "Students describe the major pre-Columbian settlements, including the cliff dwellers and pueblo people of the desert Southwest, the American Indians of the Pacific Northwest, the nomadic nations of the Great Plains, and the woodland peoples east of the Mississippi River." },
  { standard_id: "5.2", grade: 5, title: "Age of Exploration", description: "Students trace the routes of early explorers and describe the early explorations of the Americas." },
  { standard_id: "5.3", grade: 5, title: "Colonial Period", description: "Students describe the cooperation and conflict that existed among the American Indians and between the Indian nations and the new settlers." },
  { standard_id: "5.4", grade: 5, title: "Causes of the Revolution", description: "Students understand the political, religious, social, and economic institutions that evolved in the colonial era." },
  { standard_id: "5.5", grade: 5, title: "American Revolution", description: "Students explain the causes of the American Revolution." },
  { standard_id: "5.6", grade: 5, title: "Constitution and Government", description: "Students understand the course and consequences of the American Revolution." },
  { standard_id: "5.7", grade: 5, title: "New Nation", description: "Students describe the people and events associated with the development of the U.S. Constitution and analyze the Constitution's significance as the foundation of the American republic." },
  { standard_id: "5.8", grade: 5, title: "Westward Expansion", description: "Students trace the colonization, immigration, and settlement patterns of the American people from 1789 to the mid-1800s." },

  // Grade 6 - World History and Geography: Ancient Civilizations
  { standard_id: "6.1", grade: 6, title: "Early Humankind", description: "Students describe what is known through archaeological studies of the early physical and cultural development of humankind from the Paleolithic era to the agricultural revolution." },
  { standard_id: "6.2", grade: 6, title: "Ancient Mesopotamia", description: "Students analyze the geographic, political, economic, religious, and social structures of the early civilizations of Mesopotamia, Egypt, and Kush." },
  { standard_id: "6.3", grade: 6, title: "Ancient Egypt", description: "Students analyze the geographic, political, economic, religious, and social structures of the Ancient Hebrews." },
  { standard_id: "6.4", grade: 6, title: "Ancient Israel", description: "Students analyze the geographic, political, economic, religious, and social structures of the early civilizations of Ancient Greece." },
  { standard_id: "6.5", grade: 6, title: "Ancient Greece", description: "Students analyze the geographic, political, economic, religious, and social structures of the early civilizations of India." },
  { standard_id: "6.6", grade: 6, title: "Ancient India", description: "Students analyze the geographic, political, economic, religious, and social structures of the early civilizations of China." },
  { standard_id: "6.7", grade: 6, title: "Ancient China and Rome", description: "Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Rome." },

  // Grade 7 - World History and Geography: Medieval and Early Modern Times
  { standard_id: "7.1", grade: 7, title: "Roman Empire", description: "Students analyze the causes and effects of the vast expansion and ultimate disintegration of the Roman Empire." },
  { standard_id: "7.2", grade: 7, title: "Islam in the Middle Ages", description: "Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Islam in the Middle Ages." },
  { standard_id: "7.3", grade: 7, title: "Medieval China", description: "Students analyze the geographic, political, economic, religious, and social structures of the civilizations of China in the Middle Ages." },
  { standard_id: "7.4", grade: 7, title: "Sub-Saharan Africa", description: "Students analyze the geographic, political, economic, religious, and social structures of the sub-Saharan civilizations of Ghana and Mali in Medieval Africa." },
  { standard_id: "7.5", grade: 7, title: "Medieval Japan", description: "Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Japan." },
  { standard_id: "7.6", grade: 7, title: "Medieval Europe", description: "Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Europe." },
  { standard_id: "7.7", grade: 7, title: "Mesoamerican and Andean Civilizations", description: "Students compare and contrast the geographic, political, economic, religious, and social structures of the Meso-American and Andean civilizations." },
  { standard_id: "7.8", grade: 7, title: "Renaissance", description: "Students analyze the origins, accomplishments, and geographic diffusion of the Renaissance." },
  { standard_id: "7.9", grade: 7, title: "Reformation", description: "Students analyze the historical developments of the Reformation." },
  { standard_id: "7.10", grade: 7, title: "Scientific Revolution", description: "Students analyze the historical developments of the Scientific Revolution and its lasting effect on religious, political, and cultural institutions." },
  { standard_id: "7.11", grade: 7, title: "Age of Exploration", description: "Students analyze political and economic change in the sixteenth, seventeenth, and eighteenth centuries (the Age of Exploration, the Enlightenment, and the Age of Reason)." },

  // Grade 8 - United States History and Geography: Growth and Conflict
  { standard_id: "8.1", grade: 8, title: "Founding Ideals", description: "Students understand the major events preceding the founding of the nation and relate their significance to the development of American constitutional democracy." },
  { standard_id: "8.2", grade: 8, title: "Constitution", description: "Students analyze the political principles underlying the U.S. Constitution and compare the enumerated and implied powers of the federal government." },
  { standard_id: "8.3", grade: 8, title: "Critical Developments 1787-1800", description: "Students understand the foundation of the American political system and the ways in which citizens participate and the importance of civic responsibility." },
  { standard_id: "8.4", grade: 8, title: "Foreign Policy", description: "Students analyze the aspirations and ideals of the people of the new nation." },
  { standard_id: "8.5", grade: 8, title: "Westward Expansion", description: "Students analyze U.S. foreign policy in the early Republic." },
  { standard_id: "8.6", grade: 8, title: "Divergent Paths", description: "Students analyze the divergent paths of the American people from 1800 to the mid-1800s and the challenges they faced." },
  { standard_id: "8.7", grade: 8, title: "Economic Development", description: "Students analyze the divergent paths of the American people in the South from 1800 to the mid-1800s." },
  { standard_id: "8.8", grade: 8, title: "Reform Movements", description: "Students analyze the early and steady attempts to abolish slavery and to realize the ideals of the Declaration of Independence." },
  { standard_id: "8.9", grade: 8, title: "Civil War Era", description: "Students analyze the early and steady attempts to abolish slavery and to realize the ideals of the Declaration of Independence." },
  { standard_id: "8.10", grade: 8, title: "Civil War", description: "Students analyze the multiple causes, key events, and complex consequences of the Civil War." },
  { standard_id: "8.11", grade: 8, title: "Reconstruction", description: "Students analyze the character and lasting consequences of Reconstruction." },
  { standard_id: "8.12", grade: 8, title: "Industrial America", description: "Students analyze the transformation of the American economy and the changing social and political conditions in the United States in response to the Industrial Revolution." },

  // Grade 10 - World History, Culture, and Geography: The Modern World
  { standard_id: "10.1", grade: 10, title: "Ancient World Foundations", description: "Students relate the moral and ethical principles in ancient Greek and Roman philosophy, in Judaism, and in Christianity to the development of Western political thought." },
  { standard_id: "10.2", grade: 10, title: "Democratic Revolutions", description: "Students compare and contrast the Glorious Revolution of England, the American Revolution, and the French Revolution and their enduring effects." },
  { standard_id: "10.3", grade: 10, title: "Industrial Revolution", description: "Students analyze the effects of the Industrial Revolution in England, France, Germany, Japan, and the United States." },
  { standard_id: "10.4", grade: 10, title: "Imperialism", description: "Students analyze patterns of global change in the era of New Imperialism in at least two of the following regions or countries: Africa, Southeast Asia, China, India, Latin America, and the Philippines." },
  { standard_id: "10.5", grade: 10, title: "World War I", description: "Students analyze the causes and course of the First World War." },
  { standard_id: "10.6", grade: 10, title: "Totalitarianism", description: "Students analyze the effects of the First World War." },
  { standard_id: "10.7", grade: 10, title: "Rise of Fascism", description: "Students analyze the rise of totalitarian governments after World War I." },
  { standard_id: "10.8", grade: 10, title: "World War II", description: "Students analyze the causes and consequences of World War II." },
  { standard_id: "10.9", grade: 10, title: "Cold War", description: "Students analyze the international developments in the post-World War II world." },
  { standard_id: "10.10", grade: 10, title: "Nation Building", description: "Students analyze instances of nation-building in the contemporary world in at least two of the following regions or countries: the Middle East, Africa, Mexico and other parts of Latin America, and China." },
  { standard_id: "10.11", grade: 10, title: "Contemporary World", description: "Students analyze the integration of countries into the world economy and the information, technological, and communications revolutions." },

  // Grade 11 - United States History and Geography: Continuity and Change in the Twentieth Century
  { standard_id: "11.1", grade: 11, title: "Founding Principles", description: "Students analyze the significant events in the founding of the nation and its attempts to realize the philosophy of government described in the Declaration of Independence." },
  { standard_id: "11.2", grade: 11, title: "Industrial America", description: "Students analyze the relationship among the rise of industrialization, large-scale rural-to-urban migration, and massive immigration from Southern and Eastern Europe." },
  { standard_id: "11.3", grade: 11, title: "Corporate America", description: "Students analyze the role religion played in the founding of America, its lasting moral, social, and political impacts, and issues regarding religious liberty." },
  { standard_id: "11.4", grade: 11, title: "World War I", description: "Students trace the rise of the United States to its role as a world power in the twentieth century." },
  { standard_id: "11.5", grade: 11, title: "1920s", description: "Students analyze the major political, social, economic, technological, and cultural developments of the 1920s." },
  { standard_id: "11.6", grade: 11, title: "Great Depression and New Deal", description: "Students analyze the different explanations for the Great Depression and how the New Deal fundamentally changed the role of the federal government." },
  { standard_id: "11.7", grade: 11, title: "World War II", description: "Students analyze America's participation in World War II." },
  { standard_id: "11.8", grade: 11, title: "Cold War Era", description: "Students analyze the economic boom and social transformation of post-World War II America." },
  { standard_id: "11.9", grade: 11, title: "Postwar America", description: "Students analyze U.S. foreign policy since World War II." },
  { standard_id: "11.10", grade: 11, title: "Civil Rights Movement", description: "Students analyze the development of federal civil rights and voting rights." },
  { standard_id: "11.11", grade: 11, title: "Contemporary America", description: "Students analyze the major social problems and domestic policy issues in contemporary American society." },

  // Grade 12 - Principles of American Democracy and Economics
  { standard_id: "12.1", grade: 12, title: "Fundamental Principles", description: "Students explain the fundamental principles and moral values of American democracy as expressed in the U.S. Constitution and other essential documents of American democracy." },
  { standard_id: "12.2", grade: 12, title: "Federal Government", description: "Students evaluate and take and defend positions on the scope and limits of rights and obligations as democratic citizens, the relationships among them, and how they are secured." },
  { standard_id: "12.3", grade: 12, title: "Political Parties", description: "Students evaluate and take and defend positions on what the fundamental values and principles of civil society are, their interdependence, and the meaning and importance of those values and principles for a free society." },
  { standard_id: "12.4", grade: 12, title: "Constitution and Rights", description: "Students analyze the unique roles and responsibilities of the three branches of government as established by the U.S. Constitution." },
  { standard_id: "12.5", grade: 12, title: "Legal System", description: "Students summarize landmark U.S. Supreme Court interpretations of the Constitution and its amendments." },
  { standard_id: "12.6", grade: 12, title: "State and Local Government", description: "Students evaluate issues regarding campaigns for national, state, and local elective offices." },
  { standard_id: "12.7", grade: 12, title: "Foreign Policy", description: "Students analyze and compare the powers and procedures of the national, state, tribal, and local governments." },
  { standard_id: "12.8", grade: 12, title: "International Relations", description: "Students evaluate and take and defend positions on the influence of the media on American political life." },
  { standard_id: "12.9", grade: 12, title: "Economics Principles", description: "Students analyze the origins, characteristics, and development of different political systems across time, with emphasis on the quest for political democracy, its advances and its obstacles." },
  { standard_id: "12.10", grade: 12, title: "American Economic System", description: "Students formulate questions about and defend their analyses of tensions within our constitutional democracy and the importance of maintaining a balance between the following concepts." },
];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Starting California standards seeding...");

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Check how many standards we have
    const { count: existingCount, error: countError } = await supabase
      .from('cra_standard_units')
      .select('*', { count: 'exact', head: true })
      .eq('state', 'CA');

    if (countError) {
      console.error("Error counting existing standards:", countError);
      throw countError;
    }

    console.log(`Found ${existingCount} existing CA standards in database`);

    // If we have fewer than expected standards, seed them
    if ((existingCount || 0) < CALIFORNIA_STANDARDS.length) {
      console.log(`Seeding ${CALIFORNIA_STANDARDS.length} California standards...`);

      // Prepare data for upsert
      const standardsToUpsert = CALIFORNIA_STANDARDS.map(s => ({
        standard_id: s.standard_id,
        grade: s.grade,
        title: s.title,
        description: s.description,
        state: 'CA'
      }));

      // Upsert all standards (insert or update if exists)
      const { error: upsertError } = await supabase
        .from('cra_standard_units')
        .upsert(standardsToUpsert, { 
          onConflict: 'standard_id,state',
          ignoreDuplicates: false 
        });

      if (upsertError) {
        console.error("Error upserting standards:", upsertError);
        throw upsertError;
      }

      console.log("Successfully seeded California standards");

      return new Response(JSON.stringify({ 
        success: true, 
        message: `Seeded ${CALIFORNIA_STANDARDS.length} California standards`,
        seeded: true
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log("Standards already exist, no seeding needed");
    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Standards already exist',
      seeded: false
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: unknown) {
    console.error('Error in seed-california-standards:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMessage 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
