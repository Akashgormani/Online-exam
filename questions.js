// Each row contains the prompt followed by the correct answer and three distractors.
// The app shuffles the choices before each attempt.
const bank = {
  Mathematics: [
    ["What is 15% of 240?", "36","24","42","30"],
    ["If 3x + 7 = 22, what is x?", "5","3","7","6"],
    ["What is the area of a triangle with base 12 cm and height 5 cm?", "30 cm²","60 cm²","17 cm²","34 cm²"],
    ["Which number is prime?", "29","33","39","51"],
    ["What is the median of 8, 3, 10, 2 and 7?", "7","8","6","3"]
  ],
  Science: [
    ["Which planet has the shortest year?", "Mercury","Mars","Earth","Venus"],
    ["Which particle has a negative electric charge?", "Electron","Proton","Photon","Neutron"],
    ["Which organ pumps blood around the human body?", "Heart","Kidney","Liver","Lung"],
    ["What is the chemical symbol for potassium?", "K","P","Po","Pt"],
    ["Which gas do plants absorb during photosynthesis to make sugars?", "Carbon dioxide","Oxygen","Hydrogen","Helium"]
  ],
  Geography: [
    ["Which city is the capital of Canada?", "Ottawa","Toronto","Montreal","Vancouver"],
    ["Which ocean is the largest by surface area?", "Pacific","Atlantic","Indian","Arctic"],
    ["Which river flows through Cairo?", "Nile","Congo","Niger","Zambezi"],
    ["Which country is home to Mount Fuji?", "Japan","China","South Korea","Nepal"],
    ["Which imaginary line marks zero degrees latitude?", "Equator","Prime Meridian","Tropic of Cancer","Arctic Circle"]
  ],
  History: [
    ["Which civilization built Machu Picchu?", "Inca","Maya","Aztec","Olmec"],
    ["In which year did humans first land on the Moon?", "1969","1957","1961","1972"],
    ["Who was the first emperor of Rome?", "Augustus","Nero","Julius Caesar","Trajan"],
    ["Where did the Industrial Revolution begin?", "Great Britain","France","Japan","Italy"],
    ["Which wall fell in 1989?", "Berlin Wall","Hadrian’s Wall","Great Wall of China","Antonine Wall"]
  ],
  English: [
    ["Which word means the same as rapid?", "Swift","Late","Gentle","Steady"],
    ["Which word is the adverb in “Mia sang beautifully”?", "Beautifully","Sang","Mia","None"],
    ["What is the plural of mouse (the animal)?", "Mice","Mouses","Meese","Mouse"],
    ["Choose the correct spelling.", "Necessary","Neccessary","Necesary","Necessery"],
    ["Complete the sentence “They have ___ home.”", "gone","went","go","going"]
  ],
  Technology: [
    ["Which language is used to style web pages?", "CSS","SQL","HTML","Markdown"],
    ["How many bits are in a standard byte?", "8","4","16","32"],
    ["What does CPU stand for?", "Central Processing Unit","Core Program Utility","Computer Power Unit","Central Protocol Unit"],
    ["Which is a web browser?", "Firefox","Linux","Python","Android"],
    ["Which decimal number equals binary 1010?", "10","8","12","5"]
  ]
};
