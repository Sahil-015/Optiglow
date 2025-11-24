const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const product = {
  name: "OptiGlow Flex Frames",
  description: "Flexible & lightweight eyewear for daily use.",
  price: 129,
  imageUrl: "https://placehold.co/300x200",
  category: "Eyewear"
};

fetch('http://localhost:5000/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(product)
})
.then(res => res.json())
.then(data => {
  console.log("✅ Product added:", data);
})
.catch(err => {
  console.error("❌ Error:", err);
});
