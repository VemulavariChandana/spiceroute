import { Recipe, RecipeCategoryInfo } from '@/types/recipe';

// Import category images
import snacksCategoryImage from '@/assets/snacks-category.jpg';
import startersCategoryImage from '@/assets/starters-category.jpg';
import mainCourseCategoryImage from '@/assets/main-course-category.jpg';
import dessertsCategoryImage from '@/assets/desserts-category.jpg';

// Import recipe images
import samosaImage from '@/assets/samosa.jpg';
import paneerTikkaImage from '@/assets/paneer-tikka.jpg';
import butterChickenImage from '@/assets/butter-chicken.jpg';
import gulabJamunImage from '@/assets/gulab-jamun.jpg';
import alooTikkiImage from '@/assets/aloo-tikki.jpg';
import biryaniImage from '@/assets/biryani.jpg';

// New recipe images
import pakoraImage from '@/assets/pakora.jpg';
import dhoklaImage from '@/assets/dhokla.jpg';
import kachoriImage from '@/assets/kachori.jpg';
import chickenTikkaImage from '@/assets/chicken-tikka.jpg';
import seekhKebabImage from '@/assets/seekh-kebab.jpg';
import alooChaatImage from '@/assets/aloo-chaat.jpg';
import palakPaneerImage from '@/assets/palak-paneer.jpg';
import rajmaImage from '@/assets/rajma.jpg';
import fishCurryImage from '@/assets/fish-curry.jpg';
import rasmalaiImage from '@/assets/rasmalai.jpg';
import kheerImage from '@/assets/kheer.jpg';
import jalebiImage from '@/assets/jalebi.jpg';

export const recipeCategories: RecipeCategoryInfo[] = [
  {
    id: 'snacks',
    name: 'Snacks',
    description: 'Delicious Indian snacks perfect for any time of day',
    image: snacksCategoryImage
  },
  {
    id: 'starters',
    name: 'Starters',
    description: 'Appetizing starters to begin your meal',
    image: startersCategoryImage
  },
  {
    id: 'main-course',
    name: 'Main Course',
    description: 'Hearty main dishes that satisfy your hunger',
    image: mainCourseCategoryImage
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Sweet treats to end your meal perfectly',
    image: dessertsCategoryImage
  }
];

export const recipes: Recipe[] = [
  {
    id: 'samosa',
    title: 'Classic Samosa',
    description: 'Crispy triangular pastries filled with spiced potatoes and peas',
    category: 'snacks',
    cookingTime: 45,
    servings: 6,
    difficulty: 'Medium',
    image: samosaImage,
    ingredients: [
      '2 cups all-purpose flour',
      '4 tbsp oil',
      '1/2 tsp salt',
      '4-5 medium potatoes, boiled and cubed',
      '1 cup green peas',
      '2 tsp cumin seeds',
      '1 tsp ginger-garlic paste',
      '2 green chilies, finely chopped',
      '1 tsp garam masala',
      '1/2 tsp turmeric powder',
      'Oil for deep frying',
      'Water as needed'
    ],
    instructions: [
      'Make dough with flour, oil, salt and water. Rest for 30 minutes.',
      'Heat oil in pan, add cumin seeds and let them splutter.',
      'Add ginger-garlic paste, green chilies and sauté.',
      'Add potatoes, peas, turmeric, garam masala and salt. Mix well and cool.',
      'Roll dough into oval shapes, cut in half and form cones.',
      'Fill with potato mixture, seal edges with water.',
      'Deep fry in hot oil until golden brown and crispy.',
      'Serve hot with mint or tamarind chutney.'
    ],
    tags: ['vegetarian', 'crispy', 'traditional', 'popular']
  },
  {
    id: 'paneer-tikka',
    title: 'Paneer Tikka',
    description: 'Grilled cottage cheese cubes marinated in aromatic spices',
    category: 'starters',
    cookingTime: 30,
    servings: 4,
    difficulty: 'Easy',
    image: paneerTikkaImage,
    ingredients: [
      '250g paneer, cut into cubes',
      '1 cup yogurt',
      '1 tbsp ginger-garlic paste',
      '1 tsp red chili powder',
      '1/2 tsp turmeric powder',
      '1 tsp garam masala',
      '1 tbsp lemon juice',
      '2 tbsp oil',
      '1 onion, cut into squares',
      '1 bell pepper, cut into squares',
      'Salt to taste'
    ],
    instructions: [
      'Mix yogurt, ginger-garlic paste, spices, lemon juice and salt.',
      'Marinate paneer cubes in this mixture for 2 hours.',
      'Thread paneer, onion and bell pepper on skewers.',
      'Grill or bake at 200°C for 15-20 minutes, turning occasionally.',
      'Brush with oil while cooking for extra flavor.',
      'Serve hot with sliced onions and mint chutney.'
    ],
    tags: ['vegetarian', 'grilled', 'protein-rich', 'party-favorite']
  },
  {
    id: 'butter-chicken',
    title: 'Butter Chicken',
    description: 'Creamy tomato-based curry with tender chicken pieces',
    category: 'main-course',
    cookingTime: 60,
    servings: 4,
    difficulty: 'Medium',
    image: butterChickenImage,
    ingredients: [
      '500g chicken, cut into pieces',
      '1 cup yogurt',
      '1 tbsp ginger-garlic paste',
      '1 tsp red chili powder',
      '1/2 tsp turmeric powder',
      '400g canned tomatoes',
      '1 cup heavy cream',
      '2 tbsp butter',
      '1 tsp garam masala',
      '1 tsp cumin powder',
      '2 tbsp oil',
      'Salt to taste',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Marinate chicken with yogurt, half the ginger-garlic paste, chili powder, turmeric and salt for 1 hour.',
      'Cook marinated chicken in a pan until done. Set aside.',
      'Heat butter and oil, add remaining ginger-garlic paste.',
      'Add tomatoes, cook until soft and mushy.',
      'Add spices and cook for 2 minutes.',
      'Add cream and simmer for 5 minutes.',
      'Add cooked chicken and simmer for 10 minutes.',
      'Garnish with cilantro and serve with rice or naan.'
    ],
    tags: ['non-vegetarian', 'creamy', 'restaurant-style', 'popular']
  },
  {
    id: 'gulab-jamun',
    title: 'Gulab Jamun',
    description: 'Sweet dumplings soaked in rose-flavored sugar syrup',
    category: 'desserts',
    cookingTime: 45,
    servings: 8,
    difficulty: 'Medium',
    image: gulabJamunImage,
    ingredients: [
      '1 cup milk powder',
      '1/4 cup all-purpose flour',
      '2 tbsp semolina',
      '1/4 tsp baking soda',
      '2 tbsp ghee',
      'Milk as needed',
      '2 cups sugar',
      '2 cups water',
      '4-5 green cardamom pods',
      '1 tsp rose water',
      'Oil for deep frying'
    ],
    instructions: [
      'Mix milk powder, flour, semolina, baking soda and ghee.',
      'Add milk gradually to form a soft dough.',
      'Make small balls from the dough.',
      'Heat oil and fry balls on low heat until golden brown.',
      'For syrup: Boil sugar, water and cardamom until sticky.',
      'Add rose water to syrup.',
      'Soak hot fried balls in warm syrup.',
      'Let them absorb syrup for 2 hours before serving.'
    ],
    tags: ['vegetarian', 'sweet', 'festival-special', 'traditional']
  },
  {
    id: 'aloo-tikki',
    title: 'Aloo Tikki',
    description: 'Crispy potato patties seasoned with aromatic spices',
    category: 'snacks',
    cookingTime: 30,
    servings: 4,
    difficulty: 'Easy',
    image: alooTikkiImage,
    ingredients: [
      '4 large potatoes, boiled and mashed',
      '1 tsp cumin seeds',
      '1 tsp coriander seeds, crushed',
      '1 green chili, finely chopped',
      '1 tsp ginger, minced',
      '1/2 tsp red chili powder',
      '1/2 tsp garam masala',
      '2 tbsp fresh cilantro, chopped',
      '2 tbsp cornstarch',
      'Salt to taste',
      'Oil for shallow frying'
    ],
    instructions: [
      'Mix mashed potatoes with all spices, herbs and cornstarch.',
      'Form mixture into small round patties.',
      'Heat oil in a pan over medium heat.',
      'Cook patties until golden brown on both sides.',
      'Serve hot with tamarind chutney and yogurt.',
      'Garnish with chopped onions and cilantro.'
    ],
    tags: ['vegetarian', 'crispy', 'street-food', 'quick']
  },
  {
    id: 'pakora',
    title: 'Mixed Vegetable Pakora',
    description: 'Crispy fritters made with assorted vegetables and chickpea flour',
    category: 'snacks',
    cookingTime: 25,
    servings: 4,
    difficulty: 'Easy',
    image: pakoraImage,
    ingredients: [
      '1 cup chickpea flour (besan)',
      '1 large onion, thinly sliced',
      '1 medium potato, thinly sliced',
      '1 cup spinach leaves',
      '2 green chilies, chopped',
      '1 tsp ginger, minced',
      '1/2 tsp cumin seeds',
      '1/2 tsp coriander seeds, crushed',
      '1/4 tsp turmeric powder',
      '1/2 tsp red chili powder',
      'Salt to taste',
      'Water as needed',
      'Oil for deep frying'
    ],
    instructions: [
      'Mix chickpea flour with all spices and salt in a bowl.',
      'Add water gradually to make a thick batter.',
      'Add sliced vegetables and mix well to coat.',
      'Heat oil in a deep pan over medium heat.',
      'Drop spoonfuls of batter-coated vegetables into hot oil.',
      'Fry until golden brown and crispy, about 4-5 minutes.',
      'Remove and drain on paper towels.',
      'Serve hot with mint or tamarind chutney.'
    ],
    tags: ['vegetarian', 'crispy', 'monsoon-special', 'tea-time']
  },
  {
    id: 'dhokla',
    title: 'Gujarati Dhokla',
    description: 'Soft and spongy steamed cake made from chickpea flour',
    category: 'snacks',
    cookingTime: 35,
    servings: 6,
    difficulty: 'Medium',
    image: dhoklaImage,
    ingredients: [
      '1 cup chickpea flour (besan)',
      '1/2 cup yogurt',
      '1 tsp ginger-green chili paste',
      '1/2 tsp turmeric powder',
      '1 tsp sugar',
      'Salt to taste',
      '3/4 cup water',
      '1 tsp eno fruit salt',
      '2 tbsp oil',
      '1 tsp mustard seeds',
      '1 tsp sesame seeds',
      '2-3 green chilies, slit',
      '8-10 curry leaves',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Mix chickpea flour, yogurt, ginger-chili paste, turmeric, sugar and salt.',
      'Add water gradually to make a smooth batter. Rest for 15 minutes.',
      'Grease a steaming tray or plate.',
      'Add eno to batter, mix gently and pour into greased tray.',
      'Steam for 12-15 minutes until a toothpick comes out clean.',
      'Cool completely and cut into squares.',
      'Heat oil, add mustard seeds, sesame seeds, chilies and curry leaves.',
      'Pour tempering over dhokla and garnish with cilantro.'
    ],
    tags: ['vegetarian', 'steamed', 'gujarati', 'healthy']
  },
  {
    id: 'kachori',
    title: 'Dal Kachori',
    description: 'Crispy deep-fried pastries stuffed with spiced lentil filling',
    category: 'snacks',
    cookingTime: 60,
    servings: 8,
    difficulty: 'Hard',
    image: kachoriImage,
    ingredients: [
      '2 cups all-purpose flour',
      '4 tbsp oil',
      '1/2 tsp salt',
      'Water as needed',
      '1/2 cup yellow moong dal',
      '1 tsp cumin seeds',
      '1 tsp fennel seeds',
      '1 tsp ginger, minced',
      '2 green chilies, chopped',
      '1/2 tsp asafoetida',
      '1 tsp coriander powder',
      '1/2 tsp garam masala',
      '1/2 tsp red chili powder',
      'Oil for deep frying'
    ],
    instructions: [
      'Make dough with flour, oil, salt and water. Rest for 30 minutes.',
      'Soak and cook moong dal until soft. Drain and coarsely grind.',
      'Heat oil, add cumin and fennel seeds.',
      'Add ginger, chilies, asafoetida and ground dal.',
      'Add spices and cook until dry. Cool completely.',
      'Roll dough into small circles, place filling and seal edges.',
      'Deep fry on medium heat until golden and crispy.',
      'Serve hot with tamarind chutney and green chutney.'
    ],
    tags: ['vegetarian', 'crispy', 'traditional', 'festival-special']
  },
  {
    id: 'biryani',
    title: 'Chicken Biryani',
    description: 'Aromatic basmati rice layered with spiced chicken',
    category: 'main-course',
    cookingTime: 90,
    servings: 6,
    difficulty: 'Hard',
    image: biryaniImage,
    ingredients: [
      '500g chicken, cut into pieces',
      '2 cups basmati rice',
      '1 cup yogurt',
      '2 tbsp ginger-garlic paste',
      '1 tsp red chili powder',
      '1/2 tsp turmeric powder',
      '2 tsp biryani masala',
      '4 tbsp ghee',
      '2 bay leaves',
      '4 green cardamom',
      '1 black cardamom',
      '1 cinnamon stick',
      '2 onions, thinly sliced and fried',
      'Saffron soaked in warm milk',
      'Fresh mint leaves',
      'Salt to taste'
    ],
    instructions: [
      'Marinate chicken with yogurt, ginger-garlic paste, spices and salt for 2 hours.',
      'Cook marinated chicken until 70% done. Set aside.',
      'Boil rice with whole spices until 70% cooked. Drain.',
      'Layer rice and chicken in a heavy-bottomed pot.',
      'Top with fried onions, mint, saffron milk and ghee.',
      'Cover and cook on high heat for 3 minutes, then low heat for 45 minutes.',
      'Let it rest for 10 minutes before opening.',
      'Serve with raita and boiled eggs.'
    ],
    tags: ['non-vegetarian', 'aromatic', 'festive', 'royal']
  },
  {
    id: 'chicken-tikka',
    title: 'Chicken Tikka',
    description: 'Succulent grilled chicken pieces marinated in yogurt and spices',
    category: 'starters',
    cookingTime: 40,
    servings: 4,
    difficulty: 'Medium',
    image: chickenTikkaImage,
    ingredients: [
      '500g boneless chicken, cubed',
      '1/2 cup yogurt',
      '1 tbsp ginger-garlic paste',
      '1 tsp red chili powder',
      '1/2 tsp turmeric powder',
      '1 tsp garam masala',
      '1 tsp coriander powder',
      '2 tbsp lemon juice',
      '2 tbsp oil',
      '1 tsp kasoori methi',
      'Salt to taste',
      'Onion and bell pepper for skewering'
    ],
    instructions: [
      'Mix all marinade ingredients in a bowl.',
      'Add chicken pieces and marinate for at least 2 hours.',
      'Thread chicken with vegetables on skewers.',
      'Preheat grill or oven to 200°C.',
      'Grill for 20-25 minutes, turning occasionally.',
      'Brush with oil while cooking for extra flavor.',
      'Serve hot with sliced onions and mint chutney.',
      'Garnish with lemon wedges and fresh cilantro.'
    ],
    tags: ['non-vegetarian', 'grilled', 'protein-rich', 'punjabi']
  },
  {
    id: 'seekh-kebab',
    title: 'Seekh Kebab',
    description: 'Spiced minced meat skewers grilled to perfection',
    category: 'starters',
    cookingTime: 45,
    servings: 6,
    difficulty: 'Medium',
    image: seekhKebabImage,
    ingredients: [
      '500g minced mutton or chicken',
      '2 tbsp ginger-garlic paste',
      '2 green chilies, finely chopped',
      '1 medium onion, finely chopped',
      '2 tbsp fresh cilantro, chopped',
      '1 tsp red chili powder',
      '1 tsp garam masala',
      '1 tsp coriander powder',
      '1/2 tsp cumin powder',
      '1 tbsp oil',
      '1 egg',
      'Salt to taste'
    ],
    instructions: [
      'Mix minced meat with all spices, herbs and egg.',
      'Knead the mixture well until sticky and combined.',
      'Refrigerate for 30 minutes to firm up.',
      'Wet hands and shape mixture around skewers.',
      'Preheat grill or oven to 200°C.',
      'Grill for 15-20 minutes, turning frequently.',
      'Brush with oil while cooking.',
      'Serve hot with naan, onions and mint chutney.'
    ],
    tags: ['non-vegetarian', 'grilled', 'spicy', 'mughlai']
  },
  {
    id: 'aloo-chaat',
    title: 'Aloo Chaat',
    description: 'Spicy potato salad with tangy chutneys and yogurt',
    category: 'starters',
    cookingTime: 20,
    servings: 4,
    difficulty: 'Easy',
    image: alooChaatImage,
    ingredients: [
      '4 medium potatoes, boiled and cubed',
      '1/2 cup yogurt, whisked',
      '2 tbsp tamarind chutney',
      '2 tbsp mint chutney',
      '1 tsp chaat masala',
      '1/2 tsp red chili powder',
      '1/4 tsp black salt',
      '1 small onion, finely chopped',
      '2 tbsp pomegranate seeds',
      '2 tbsp sev (fine noodles)',
      'Fresh cilantro, chopped',
      'Regular salt to taste'
    ],
    instructions: [
      'Cut boiled potatoes into small cubes.',
      'Arrange potato cubes in serving bowls.',
      'Top with whisked yogurt.',
      'Drizzle both chutneys over the potatoes.',
      'Sprinkle chaat masala, chili powder and black salt.',
      'Add chopped onions and pomegranate seeds.',
      'Garnish with sev and fresh cilantro.',
      'Serve immediately while crispy.'
    ],
    tags: ['vegetarian', 'tangy', 'street-food', 'refreshing']
  },
  {
    id: 'palak-paneer',
    title: 'Palak Paneer',
    description: 'Creamy spinach curry with soft cottage cheese cubes',
    category: 'main-course',
    cookingTime: 45,
    servings: 4,
    difficulty: 'Medium',
    image: palakPaneerImage,
    ingredients: [
      '500g fresh spinach',
      '200g paneer, cubed',
      '2 tbsp oil',
      '1 tsp cumin seeds',
      '1 large onion, chopped',
      '3 garlic cloves',
      '1 inch ginger',
      '2 tomatoes, chopped',
      '1/2 tsp turmeric powder',
      '1 tsp red chili powder',
      '1 tsp garam masala',
      '1/4 cup cream',
      '1 tbsp butter',
      'Salt to taste'
    ],
    instructions: [
      'Blanch spinach in boiling water for 2 minutes. Drain and blend to puree.',
      'Heat oil, add cumin seeds and let them splutter.',
      'Add onions, ginger-garlic and sauté until golden.',
      'Add tomatoes and cook until soft.',
      'Add turmeric, chili powder and cook for 1 minute.',
      'Add spinach puree and simmer for 10 minutes.',
      'Add paneer cubes and garam masala.',
      'Finish with cream and butter. Serve with roti or rice.'
    ],
    tags: ['vegetarian', 'creamy', 'healthy', 'north-indian']
  },
  {
    id: 'rajma',
    title: 'Rajma Curry',
    description: 'Rich kidney bean curry in aromatic tomato gravy',
    category: 'main-course',
    cookingTime: 75,
    servings: 6,
    difficulty: 'Medium',
    image: rajmaImage,
    ingredients: [
      '2 cups dried kidney beans, soaked overnight',
      '3 tbsp oil',
      '2 bay leaves',
      '1 large onion, finely chopped',
      '4 tomatoes, pureed',
      '2 tbsp ginger-garlic paste',
      '2 tsp red chili powder',
      '1 tsp turmeric powder',
      '2 tsp coriander powder',
      '1 tsp garam masala',
      '1 tsp cumin powder',
      'Salt to taste',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Pressure cook soaked rajma with salt for 15-20 minutes.',
      'Heat oil, add bay leaves and onions. Cook until golden.',
      'Add ginger-garlic paste and sauté for 1 minute.',
      'Add tomato puree and cook until oil separates.',
      'Add all spices and cook for 2 minutes.',
      'Add cooked rajma with its water.',
      'Simmer for 20-25 minutes until thick.',
      'Garnish with cilantro and serve with rice.'
    ],
    tags: ['vegetarian', 'protein-rich', 'punjabi', 'comfort-food']
  },
  {
    id: 'fish-curry',
    title: 'Goan Fish Curry',
    description: 'Coconut-based curry with fish in aromatic spices',
    category: 'main-course',
    cookingTime: 35,
    servings: 4,
    difficulty: 'Medium',
    image: fishCurryImage,
    ingredients: [
      '500g fish fillets (kingfish or pomfret)',
      '1 cup coconut milk',
      '1 tbsp coconut oil',
      '1 large onion, sliced',
      '3 tomatoes, chopped',
      '2 tbsp tamarind paste',
      '2 tsp ginger-garlic paste',
      '2 tsp red chili powder',
      '1 tsp turmeric powder',
      '1 tsp coriander powder',
      '10-12 curry leaves',
      '2 green chilies, slit',
      'Salt to taste'
    ],
    instructions: [
      'Marinate fish with turmeric and salt for 15 minutes.',
      'Heat coconut oil, add curry leaves and green chilies.',
      'Add onions and sauté until translucent.',
      'Add ginger-garlic paste and cook for 1 minute.',
      'Add tomatoes and all spices. Cook until soft.',
      'Add tamarind paste and coconut milk.',
      'Bring to boil, then add fish pieces.',
      'Simmer for 8-10 minutes. Serve with rice.'
    ],
    tags: ['non-vegetarian', 'coconut-based', 'goan', 'coastal']
  },
  {
    id: 'rasmalai',
    title: 'Rasmalai',
    description: 'Soft cottage cheese dumplings in sweetened milk',
    category: 'desserts',
    cookingTime: 60,
    servings: 8,
    difficulty: 'Hard',
    image: rasmalaiImage,
    ingredients: [
      '1 liter full-fat milk',
      '2 tbsp lemon juice',
      '1 liter milk for ras',
      '1/2 cup sugar',
      '4-5 green cardamom pods',
      '10-12 almonds, chopped',
      '10-12 pistachios, chopped',
      '1/4 tsp saffron',
      '2 tbsp warm milk for saffron',
      '1 cup sugar for syrup',
      '3 cups water'
    ],
    instructions: [
      'Boil milk, add lemon juice to curdle. Strain and rinse chenna.',
      'Knead chenna until smooth and make small balls.',
      'Make sugar syrup with water and 1 cup sugar. Boil chenna balls for 15 minutes.',
      'Boil 1 liter milk until reduced to half.',
      'Add sugar, cardamom and saffron milk.',
      'Squeeze excess syrup from chenna balls and add to milk.',
      'Simmer for 5 minutes and cool.',
      'Garnish with nuts and serve chilled.'
    ],
    tags: ['vegetarian', 'sweet', 'bengali', 'festive']
  },
  {
    id: 'kheer',
    title: 'Rice Kheer',
    description: 'Creamy rice pudding flavored with cardamom and nuts',
    category: 'desserts',
    cookingTime: 50,
    servings: 6,
    difficulty: 'Easy',
    image: kheerImage,
    ingredients: [
      '1/2 cup basmati rice',
      '1 liter full-fat milk',
      '1/2 cup sugar',
      '4-5 green cardamom pods, crushed',
      '10 almonds, chopped',
      '10 pistachios, chopped',
      '1 tbsp raisins',
      '1/4 tsp saffron',
      '2 tbsp warm milk',
      '1 tbsp ghee'
    ],
    instructions: [
      'Wash and soak rice for 30 minutes.',
      'Soak saffron in warm milk.',
      'Boil milk in a heavy-bottomed pan.',
      'Add soaked rice and cook on low heat, stirring frequently.',
      'Cook until rice is completely soft and milk is thickened.',
      'Add sugar, cardamom and saffron milk.',
      'Cook for 5 more minutes.',
      'Garnish with nuts and raisins fried in ghee.'
    ],
    tags: ['vegetarian', 'sweet', 'traditional', 'creamy']
  },
  {
    id: 'jalebi',
    title: 'Jalebi',
    description: 'Crispy spiral-shaped sweets soaked in sugar syrup',
    category: 'desserts',
    cookingTime: 45,
    servings: 10,
    difficulty: 'Hard',
    image: jalebiImage,
    ingredients: [
      '1 cup all-purpose flour',
      '2 tbsp yogurt',
      '1/4 tsp baking powder',
      '1 tbsp oil',
      'Water as needed',
      '2 cups sugar',
      '1 cup water',
      '1/2 tsp cardamom powder',
      '1/4 tsp saffron',
      'Few drops lemon juice',
      'Oil for deep frying',
      'Orange food color (optional)'
    ],
    instructions: [
      'Make batter with flour, yogurt, baking powder, oil and water. Ferment for 8 hours.',
      'Make sugar syrup with sugar, water, cardamom, saffron and lemon juice.',
      'Heat oil for frying.',
      'Pour batter into squeeze bottle or cloth cone.',
      'Make spiral shapes directly in hot oil.',
      'Fry until crispy and golden.',
      'Immediately dip in warm sugar syrup.',
      'Serve hot or at room temperature.'
    ],
    tags: ['vegetarian', 'sweet', 'crispy', 'festival-special']
  }
];