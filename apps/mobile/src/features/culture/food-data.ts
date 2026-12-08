export type JapaneseFood = {
  id: string;
  japanese: string;
  romaji: string;
  name: string;
  glyph: string;
  description: string;
  ingredients: string[];
  steps: string[];
  color: string;
};

export const japaneseFoods: JapaneseFood[] = [
  { id: 'sushi', japanese: '寿司', romaji: 'sushi', name: 'Sushi', glyph: '🍣', description: 'Vinegared rice served with fish, vegetables, or egg. Styles and toppings vary widely by region.', ingredients: ['Sushi rice', 'Rice vinegar', 'Nori', 'Cucumber, cooked egg, or another chosen filling'], steps: ['Season warm cooked rice with a little rice vinegar and let it cool.', 'Place a small portion of rice with a chosen filling on nori or shape it by hand.', 'Serve with accompaniments you enjoy. Use cooked fillings if raw seafood is not suitable.'], color: '#FBE8EC' },
  { id: 'ramen', japanese: 'ラーメン', romaji: 'rāmen', name: 'Ramen', glyph: '🍜', description: 'Wheat noodles served in a savoury broth, often with vegetables, egg, or other toppings.', ingredients: ['Ramen noodles', 'Broth', 'Spring onion', 'Egg and vegetables'], steps: ['Warm the broth in a pot.', 'Cook noodles as directed on their packet.', 'Place noodles in a bowl, pour over broth, and add toppings. Ask an adult to handle hot pots.'], color: '#FFF0E5' },
  { id: 'onigiri', japanese: 'おにぎり', romaji: 'onigiri', name: 'Onigiri', glyph: '🍙', description: 'A portable rice ball, often wrapped with nori and filled with a savoury ingredient.', ingredients: ['Warm cooked rice', 'Nori', 'A little salt', 'Optional cooked filling'], steps: ['Wet clean hands and add a little salt.', 'Place rice in your hands, add a small filling, and shape gently into a triangle or ball.', 'Wrap with nori and enjoy fresh.'], color: '#EFF4EC' },
  { id: 'tempura', japanese: '天ぷら', romaji: 'tempura', name: 'Tempura', glyph: '🍤', description: 'Vegetables or seafood lightly coated in batter and fried until crisp.', ingredients: ['Vegetables', 'Flour', 'Cold water', 'Dipping sauce'], steps: ['Ask an adult to prepare and supervise the hot oil.', 'Mix flour and cold water briefly for a light batter.', 'Coat small pieces in batter and fry carefully until crisp; drain before serving.'], color: '#FFF0E5' },
  { id: 'takoyaki', japanese: 'たこ焼き', romaji: 'takoyaki', name: 'Takoyaki', glyph: '🐙', description: 'Round Osaka-style savoury bites traditionally made with pieces of octopus.', ingredients: ['Takoyaki batter', 'Cooked octopus', 'Spring onion', 'Takoyaki sauce'], steps: ['Pour batter into a takoyaki pan under adult supervision.', 'Add cooked octopus and spring onion to each portion.', 'Turn the bites as they cook until golden, then top with sauce.'], color: '#FBE8EC' },
  { id: 'udon', japanese: 'うどん', romaji: 'udon', name: 'Udon', glyph: '🍲', description: 'Thick wheat noodles served hot in broth or chilled with a dipping sauce.', ingredients: ['Udon noodles', 'Broth or dipping sauce', 'Spring onion', 'Optional tofu or vegetables'], steps: ['Prepare the broth or dipping sauce.', 'Boil or warm noodles following the packet directions.', 'Serve together with spring onion and your chosen toppings.'], color: '#EFF4EC' },
  { id: 'mochi', japanese: 'もち', romaji: 'mochi', name: 'Mochi', glyph: '🍡', description: 'Soft, chewy rice cakes enjoyed in sweet and savoury dishes. Small pieces should be chewed carefully.', ingredients: ['Glutinous rice flour', 'Water', 'Optional red bean paste', 'A little starch for dusting'], steps: ['Mix rice flour and water into a smooth batter.', 'Steam or microwave in short intervals, stirring carefully with adult help.', 'Cool until safe to handle, then shape small pieces with an optional filling.'], color: '#FBE8EC' },
  { id: 'matcha', japanese: '抹茶スイーツ', romaji: 'matcha suītsu', name: 'Matcha desserts', glyph: '🍵', description: 'A range of sweets flavoured with finely ground green tea powder.', ingredients: ['Matcha powder', 'Milk or yoghurt', 'Ice cream or fruit', 'Optional granola'], steps: ['Whisk a little matcha with warm water until smooth.', 'Layer yoghurt or ice cream with fruit.', 'Drizzle the matcha mixture on top and serve.'], color: '#EFF4EC' },
];
