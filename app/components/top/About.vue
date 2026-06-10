<template>
  <article id="fpfc" class="about-page page-section">
    <div class="article-container">
      <header class="about-header">
        <p class="section-kicker en-font">WHAT IS #FPFC ?</p>
        <h1 class="about-title en-font">WHAT IS #FPFC ?</h1>
      </header>

      <div class="article-content">
        <h2 class="about-message jp-font">
          「ファッキンパンク」という言葉に<br />
          魅了された奴らで集うお祭り。
        </h2>

        <p class="about-statement jp-font">自分たちの遊び場は自分たちで作らなきゃ。</p>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
.about-page {
  min-height: calc(100vh - var(--header-height));
}

.about-header {
  margin-bottom: clamp(56px, 10vw, 96px);
  padding-bottom: 32px;
  border-bottom: 1px solid var(--color-border-default);
}

.about-title {
  margin: 0;
  font-size: clamp(32px, 6vw, 48px);
  font-weight: 700;
  line-height: 1.35;
}

.about-message {
  margin: 0 0 56px;
  font-size: clamp(24px, 4vw, 32px);
  font-weight: 600;
  line-height: 1.75;
}

.about-statement {
  padding: 24px 0 24px 24px;
  border-left: 4px solid var(--color-brand);
  font-size: 18px;
  font-weight: 400;
  line-height: 2;
}
</style>
