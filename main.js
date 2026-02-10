let currentProducts = [...products];
let searchTerm = "";

function showSection(id) {
  // hide all sections
  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  // show selected section
  const activeSection = document.getElementById(id);
  if (activeSection) {
    activeSection.classList.add("active");
  }

  // render products ONLY when shop opens
  if (id === "shop") {
    renderProducts(currentProducts);
  }
}

// Load home page on page load
document.addEventListener('DOMContentLoaded', function() {
  showSection('home');
});

function renderProducts(list){
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  
  if(list.length === 0){
    container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#666;padding:40px;">No products found. Try a different search or filter.</p>';
    return;
  }
  
  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.img}" alt="${p.name}" title="${p.name}">
        <h3>${p.name}</h3>
        <p class="description">${p.description}</p>
        <p class="price">₹${p.price}</p>
        <button onclick="addToCart(${p.id})" title="Add ${p.name} to cart">Add to Cart</button>
      </div>`;
  });
}

function filterCategory(cat){
  // Clear search input when using category filter
  document.getElementById('searchInput').value = '';
  searchTerm = '';
  
  if(cat === "all"){
    currentProducts = [...products];
  } else if(cat.includes(',')){
    const names = cat.split(',').map(s => s.trim().toLowerCase());
    currentProducts = products.filter(p => names.includes(p.name.toLowerCase()));
  } else {
    currentProducts = products.filter(p => p.category === cat);
  }
  renderProducts(currentProducts);
}

function searchProduct(value){
  if (!value.trim()) {
    searchTerm = "";
    currentProducts = [...products];
    // Reset category filter to 'all'
    document.querySelectorAll(".shop-controls select")[0].value = "all";
    renderProducts(currentProducts);
    return;
  }
  
  // Show shop section when searching
  showSection('shop');
  
  // Reset category filter to 'all' when searching
  document.querySelectorAll(".shop-controls select")[0].value = "all";
  
  searchTerm = value.toLowerCase();
  
  // Reset to all products first
  let allProducts = [...products];
  
  // Filter products by search term
  let searched = allProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm) ||
    p.description.toLowerCase().includes(searchTerm) ||
    p.category.toLowerCase().includes(searchTerm)
  );
  
  // Update currentProducts to searched results so sorting works on them
  currentProducts = searched;
  
  renderProducts(searched);
}

function sortPrice(type){
  let toSort = currentProducts;
  let sorted = [...toSort];
  if(type === "low") sorted.sort((a,b)=>a.price-b.price);
  if(type === "high") sorted.sort((a,b)=>b.price-a.price);
  renderProducts(sorted);
}

// CONTACT FORM HANDLER
function handleContactSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();
  
  if(!name || !email || !subject || !message) {
    alert('Please fill in all fields');
    return;
  }
  
  // Simulate form submission
  const contactStatus = document.getElementById('contactStatus');
  contactStatus.style.display = 'block';
  
  // Reset form
  document.getElementById('contactForm').reset();
  
  // Hide success message after 3 seconds
  setTimeout(() => {
    contactStatus.style.display = 'none';
  }, 3000);
}
