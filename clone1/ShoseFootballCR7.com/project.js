const items = [
    { 
      image: 'https://m.media-amazon.com/images/I/3177hNbq8UL._SY300_.jpg',
      title: 'Shoes Football – Model A',
      description: 'Lightweight, perfect for quick sprints. Size 42, Black/Red.',
      shopUrl: 'https://example.com/shoe-a'
    },
    { 
      image: 'https://www.soccerbible.com/media/101230/ronaldo-1-min.jpg',
      title: 'Shoes Football – Model B',
      description: 'Pro-level grip, used by Ronaldo. Size 43, White/Gold.',
      shopUrl: 'https://example.com/shoe-b'
    },
    { 
      image: 'https://www.classicfootballshirts.co.uk/cdn-cgi/image/fit=pad,q=70,f=webp//pub/media/catalog/product//b/9/b953630511-3_exjw9lhmbkgftgvt.jpg',
      title: 'Shoes Football – Model C',
      description: 'Classic retro style. Size 41, Navy.',
      shopUrl: 'https://example.com/shoe-c'
    },
    { 
      image: 'https://i.pinimg.com/736x/e4/e0/cf/e4e0cf44a2457b881fd14ef277a911e7.jpg',
      title: 'Shoes Football – Model D',
      description: 'Goat CR7 ,King Of Football, Ronaldo. Size 43, Gold. White',
      shopUrl: 'https://www.pinterest.com/pin/11118330308254788/'
    },
    { 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU2U8gNVASnY046csgrSF8CMUMaKyF2J56fg&s',
      title: 'Shoes Football – Model E',
      description: 'High-ankle support. Size 40, Blue.',
      shopUrl: 'https://example.com/shoe-e'
    },
    { 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_TmlbWQSlDC7Zp7TtX81U25JkldfZEnarQ&s',
      title: 'Shoes Football – Model F',
      description: 'Budget friendly. Size 42, Orange.',
      shopUrl: 'https://example.com/shoe-f'
    }
  ];

  // ----------  Elements ----------
  const container = document.getElementById('card-container');
  const modal      = new bootstrap.Modal(document.getElementById('shoeModal'));

  // ----------  Build cards ----------
  items.forEach(item => {
    // column
    const col = document.createElement('div');
    col.className = 'col-md-4 col-sm-6 col-12 mb-4';

    // card
    const card = document.createElement('div');
    card.className = 'card text-center p-4 h-100 d-flex flex-column';

    card.innerHTML = `
      <div class="mb-4">
        <img src="${item.image}" class="rounded-circle img-fluid" alt="${item.title}"
             style="width:250px;height:250px;object-fit:contain;">
      </div>
      <div class="card-body d-flex flex-column flex-grow-1">
        <h5 class="card-title fw-bold mb-3">${item.title}</h5>
        <div class="mt-auto"></div>
      </div>
    `;

    // button (JS-created so we can attach listener)
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline-primary mt-3';
    btn.textContent = 'Go Shop';
    btn.addEventListener('click', () => openModal(item));
    card.querySelector('.card-body').appendChild(btn);

    col.appendChild(card);
    container.appendChild(col);
  });

  // ----------  Modal opener ----------
  function openModal(item) {
    document.getElementById('modalTitle').textContent   = item.title;
    document.getElementById('modalImg').src            = item.image;
    document.getElementById('modalDesc').textContent   = item.description;
    document.getElementById('modalShopLink').href      = item.shopUrl;

    modal.show();
  }