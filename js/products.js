const products = [
  {
    id: 1, name: "Holiday Candle", category: "Candles", price: 38, isNew: true,
    description: "An ivory candle nestled in evergreen branches, pine cones and bright red berries. A quiet centrepiece for the Christmas table.",
    material: "Wax, decorative greenery", review: "The little red berries looked lovely beside our white plates."
  },
  {
    id: 2, name: "Christmas Tree", category: "Christmas Trees", price: 85,
    description: "A green Christmas tree dressed in red baubles, gold garlands and a golden star. The little gifts at its base complete the scene.",
    material: "Synthetic branches, decorative ornaments", review: "The gold star was the first thing my daughter noticed."
  },
  {
    id: 3, name: "Santa Claus Doll", category: "Toys", price: 26,
    description: "A cheerful seated Santa with a snowy beard, a pointed hat and a gold star. Made to sit on a mantel or beside the tree.",
    material: "Painted resin", review: "Our Santa sits on the bookshelf all through December."
  },
  {
    id: 4, name: "Holiday Cap", category: "Accessories", price: 15, isNew: true,
    description: "A bright red Santa hat with a soft white brim and a round pom-pom. A festive finishing touch for family photos.",
    material: "Plush polyester", review: "Soft around the edges and very comfortable."
  },
  {
    id: 5, name: "Holiday Doll", category: "Toys", price: 32,
    description: "A smiling snowman in a knitted red hat and scarf, carrying a small gold bell. Pair him with Santa for a winter display.",
    material: "Painted resin and fabric", review: "He looks right at home next to our gingerbread house."
  },
  {
    id: 6, name: "Golden Candles", category: "Candles", price: 38,
    description: "Three gold pillar candles arranged with evergreen sprigs and a matching ribbon for a warm metallic accent.",
    material: "Wax, satin ribbon", review: "The golden finish reflects the lights on the tree."
  },
  {
    id: 7, name: "Berry Red Candle", category: "Candles", price: 28,
    description: "A deep red pillar candle with a ring of holly leaves, berries and tiny gold stars.",
    material: "Wax, decorative holly", review: "The red is just as rich as in the picture."
  },
  {
    id: 8, name: "Striped Candle Pair", category: "Candles", price: 42,
    description: "Two candy-striped candles in a spray of golden foliage, finished with a large red bow.",
    material: "Wax, decorative foliage", review: "We gave this pair as a housewarming gift."
  },
  {
    id: 9, name: "Ribbon Candle", category: "Candles", price: 34,
    description: "A striped Christmas candle wrapped in a red and gold bow, framed by winter greenery and berries.",
    material: "Wax, satin ribbon", review: "The bow was a perfect match for our wreath."
  }
];

const candleGallery = [1, 7, 8, 9];

function findProduct(id) {
  return products.find(product => product.id === Number(id));
}

function productImage(id, large = false) {
  const index = candleGallery.indexOf(id);
  if (index > 0 || (large && index === 0)) {
    return `assets/images/product-details/${index + 1}.jpg`;
  }
  return `assets/images/product/${id}.jpg`;
}

function productUrl(id) {
  return `product-details.html?id=${id}`;
}

function price(amount) {
  return `$${amount}`;
}
