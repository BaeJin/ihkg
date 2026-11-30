window.GuildShop = (() => {
  const media = new URL('shop-media/', document.currentScript.src);
  const title = '2026 가을 길드하우스 한정 HKG 오리지널 키캡 랜덤 박스';
  const products = [
    { id: 'single', name: '1구 키캡 키링 랜덤 박스', price: 10, image: 'hkg-single-box.webp', alt: 'HKG 오리지널 디자인 7종의 투명 1구 키링' },
    { id: 'trio', name: '3구 키캡 키링 랜덤 박스', price: 20, image: 'hkg-trio-box.webp', alt: '세 가지 키캡을 나란히 담은 투명 3구 키링 두 조합' }
  ];
  let selected = false;

  function productImage(product) {
    return `<img class="shop-keyring-photo" src="${new URL(product.image, media)}" alt="${product.alt}">`;
  }

  function card(product) {
    return `<article class="shop-product" data-shop-product="${product.id}">
      ${productImage(product)}
      <div class="shop-product-body"><h3>${product.name}</h3>
      <div class="shop-product-footer"><strong>${product.price}타코</strong><span>20개 한정</span></div></div>
    </article>`;
  }

  function render() {
    if (!selected) return `<section class="guild-shop"><div class="shop-intro"><h1>Shop</h1></div>
      <button class="shop-category" data-shop-category="keyrings">${productImage(products[0])}
      <div class="shop-category-info"><div><h2>HKG 오리지널 키캡 랜덤 박스</h2><p>1구 10타코 · 3구 20타코 · 각 20개 한정</p></div>
      <span class="shop-arrow" aria-hidden="true">↗</span></div></button></section>`;

    return `<section class="guild-shop shop-collection"><button class="shop-back" data-shop-back>← 카테고리</button>
      <div class="shop-collection-title"><h1>🎁 ${title} 🎁</h1>
      <p>이번 가을 길드하우스에서만 만나보실 수 있는 HKG 한정판 키캡 굿즈에는, 2026년 Slack 리액션 TOP 20에 오른 HKG 오리지널 이모지 4종을 담았습니다.</p>
      <p>여기에 우리 길드 대표 캐릭터 퀘스트bot-과 타코boy-, 그리고 2026 HKG 가을 길하 공식 로고까지 더해 총 7가지 HKG 오리지널 디자인 키캡!</p>
      <p>1구 20개, 3구 20개 한정. 랜덤 박스로 진행되며, 타코 스토어에서 구매 가능합니다~! 🍁<br>상품 수령지 · 가을 길드하우스</p></div>
      <div class="shop-products">${products.map(card).join('')}</div></section>`;
  }

  function bind() {
    const button = document.querySelector(selected ? '[data-shop-back]' : '[data-shop-category]');
    button.onclick = () => {
      selected = !selected;
      window.render();
      document.querySelector('#main').scrollTop = 0;
      document.querySelector(selected ? '[data-shop-back]' : '[data-shop-category]').focus({preventScroll:true});
    };
  }
  return {render, bind};
})();