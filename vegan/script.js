let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById('cartCount').innerText = cartCount;
}

document.getElementById('orderBtn').addEventListener('click', () => {
  alert('Redirecting to menu...');
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  console.log('Searching for:', e.target.value);
});

document.getElementById('locationText').addEventListener('click', () => {
  let newLoc = prompt('Enter your delivery location:');
  if (newLoc) {
    document.getElementById('locationText').innerText = newLoc;
  }
});
