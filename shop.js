window.GuildShop = (() => {
  const media = new URL('shop-media/', document.currentScript.src);
  const title = '2026 가을 길드하우스 한정 HKG 오리지널 키캡 랜덤 박스';
  const products = [
    { id: 'single', name: '1구 키캡 키링 랜덤 박스', price: 10, url: 'https://quest.mfitlab.com/gem/products/109', image: 'hkg-single-box.webp', alt: 'HKG 오리지널 디자인 7종의 투명 1구 키링' },
    { id: 'trio', name: '3구 키캡 키링 랜덤 박스', price: 20, url: 'https://quest.mfitlab.com/gem/products/110', image: 'hkg-trio-box.webp', alt: '세 가지 키캡을 나란히 담은 투명 3구 키링 두 조합' }
  ];

  function productImage(product) {
    return `<img class="shop-keyring-photo" src="${new URL(product.image, media)}" alt="${product.alt}">`;
  }

  function card(product) {
    return `<article class="shop-product" data-shop-product="${product.id}">
      <figure class="shop-product-photo">${productImage(product)}<figcaption>AI로 생성된 예상도입니다. 실물은 조금 다를 수 있습니다.</figcaption></figure>
      <div class="shop-product-body"><h3>${product.name}</h3>
      <div class="shop-product-footer"><strong>${product.price}타코</strong><span>20개 한정</span></div>
      <a class="shop-buy" href="${product.url}" target="_blank" rel="noopener" aria-label="${product.name} 구매하기">타코 스토어에서 구매하기 ↗</a></div>
    </article>`;
  }

  function render() {
    return `<section class="guild-shop shop-collection">
      <div class="shop-collection-title"><h1>${title}</h1>
      <p>길드 이모지와 캐릭터를 담은 한정 키링. 1구 10타코 · 3구 20타코</p>
      <p><strong>HKG 길드원만 구매 가능합니다.</strong></p></div>
      <div class="shop-products">${products.map(card).join('')}</div>
      <div class="shop-collection-story">
      <p>이번 가을 길드하우스에서만 만나보실 수 있는 HKG 한정판 키캡 굿즈에는, 2026년 Slack 리액션 TOP 20에 오른 HKG 오리지널 이모지 4종을 담았습니다.</p>
      <p>여기에 우리 길드 대표 캐릭터 퀘스트bot-과 타코boy-, 그리고 2026 HKG 가을 길하 공식 로고까지 더해 총 7가지 HKG 오리지널 디자인 키캡!</p>
      <p>1구 20개, 3구 20개 한정. 랜덤 박스로 진행되며, 타코 스토어에서 구매 가능합니다~! 🍁<br>상품 수령지 · 행사 기간에는 가을 길드하우스, 행사 이후에는 목화밀라트</p></div>
    </section>`;
  }
  return {render};
})();
