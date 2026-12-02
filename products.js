

const PRODUCTS = [
{   id: 1, 
    name: "Apple Airpods Pro 3rd Generation", 
    category: "Gadgets", 
    price: 18,
    hue: 24,
    image: "AIRPODS.jpg",  
    featured: true, 
    description: "Your go-to wireless earbuds for immersive sound and active noise cancellation." 
},
{   id: 2, 
    name: "LEGO Ninjago Set", 
    category: "Kids", 
    price: 22,
    hue: 140, 
    image: "LEGO.jpeg",
    featured: false, 
    description: "Build and play with the LEGO Ninjago set, featuring ninjas, vehicles, and epic adventures." 
},
{   id: 3, 
    name: "GAP Hoodie", 
    category: "Clothing", 
    price: 45,
    hue: 32, 
    image: "HOODIE.jpg",
    featured: true, 
    description: "Stay cozy and stylish with the GAP hoodie, 109cm-200cm." 
},
{   id: 4, 
    name: "Van Gogh Painting",
    category: "Living",
    price: 58,
    hue: 210, 
    image: "PAINTING.jpg",
    featured: false, 
    description: "A stunning reproduction of Van Gogh's famous work." }
    ,
{   id: 5, 
    name: "Lamp", 
    category: "Living", 
    price: 89,
    hue: 10, 
    image: "LAMP.jpg",
    featured: true, 
    description: "A modern floor lamp with a sleek design." 
},
{   id: 6, 
    name: "Barbie Re-create Dollhouse",
    category: "Kids",
    price: 120,
    hue: 45, 
    image: "DOLLHOUSE.jpg",
    featured: true, 
    description: "A detailed recreation of the iconic Barbie dollhouse." 
},
{   id: 7, 
    name: "Play-Doh Set",
    category: "Kids",
    price: 34,
    hue: 38, 
    image: "PLAY-DOH.jpg",
    featured: false, 
    description: "A set of colorful modeling clay for endless creativity." 
},
{   id: 8, 
    name: "Apple Iphone 13 Pro Max",
    category: "Gadgets",
    price: 26,
    hue: 330, 
    image: "IPHONE.jpg",
    featured: false, 
    description: "The latest iPhone with a powerful A15 Bionic chip and advanced camera system." 
},
{   id: 9, 
    name: "joggers",
    category: "Clothing",
    price: 29,
    hue: 190, 
    image: "JOGGERS.jpg",
    featured: false, 
    description: "Comfortable and stylish joggers for everyday wear." 
},
{   id: 10, 
    name: "Apple homepod mini",
    category: "Gadgets",
    price: 19,
    hue: 260, 
    image: "HOMEPOD.jpg",
    featured: false, 
    description: "A compact smart speaker with spatial audio." 
},
{   id: 11, 
    name: "Vacuum Cleaner",
    category: "Living",
    price: 38,
    hue: 90, 
    image: "VACUUM.jpg",
    featured: false, 
    description: "A reliable vacuum cleaner for all your cleaning needs." 
},
{   id: 12, 
    name: "Couch Cushion Set",
    category: "Living",
    price: 32,
    hue: 16, 
    image: "COUCH.jpg",
    featured: false, 
    description: "A set of comfortable and stylish cushion covers for your couch." 
},
{   id: 13, 
    name: "Men's Underwear set",
    category: "Clothing",
    price: 64,
    hue: 50, 
    image: "UNDERWEAR.jpg",
    featured: true, 
    description: "Comfortable and stylish cotton underwear." 
},
{   id: 14, 
    name: "Apple Ipad Pro 12.9-inch",
    category: "Gadgets",
    price: 15,
    hue: 110, 
    image: "IPAD.jpg",
    featured: false, 
    description: "The latest iPad with a powerful A15 Bionic chip and advanced camera system." 
}
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
 return "$" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
 if (p.image) {
return `
<img src="${p.image}" 
alt="${p.name}" 
loading="lazy">`;
}
return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`; 
}

function productCard(p) {
return `
<article class="card">
  <div class="card-media">${productMedia(p)}</div>
<div class="card-body">
<p class="card-cat">${p.category}</p>
<h3 class="card-title">${p.name}</h3>
<p class="card-desc">${p.description}</p>
<div class="card-foot">
<span class="price">${formatPrice(p.price)}</span>
<button class="btn btn-small" data-add="${p.id}">Add to
cart</button>
</div>
</div>
</article>`;
}