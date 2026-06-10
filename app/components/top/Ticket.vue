<template>
  <section id="ticket" class="content-section">
    <header class="section-heading">
      <span class="section-heading__number num-font">02</span>
      <div>
        <p class="section-kicker en-font">TICKET</p>
        <h2 class="section-heading__title en-font">TICKET</h2>
      </div>
    </header>

    <div class="ticket-list">
      <article
        v-for="ticket in tickets"
        :key="ticket.id"
        class="ticket-item"
        :class="{ 'ticket-item--soldout': ticket.status === 'soldout' }"
      >
        <div class="ticket-item__content">
          <h3 class="ticket-item__name">{{ ticket.name }}</h3>
          <p class="ticket-item__note">{{ ticket.note }}</p>
        </div>

        <div class="ticket-item__action">
          <p class="ticket-item__price">
            <span class="ticket-item__currency">¥</span>
            <span class="num-font">{{ ticket.price.toLocaleString() }}</span>
            <span class="ticket-item__tax">(tax in)</span>
          </p>

          <v-btn
            v-if="ticket.status === 'sale'"
            :href="ticket.link"
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
            append-icon="mdi-ticket-confirmation-outline"
          >
            BUY TICKET
          </v-btn>
          <v-chip v-else-if="ticket.status === 'soldout'" color="error">
            SOLD OUT
          </v-chip>
          <v-btn v-else disabled variant="outlined">
            COMING SOON
          </v-btn>
        </div>
      </article>
    </div>

    <div class="playguide">
      <h3 class="playguide__title en-font">PLAYGUIDE</h3>
      <v-btn
        v-for="playguide in playguides"
        :key="playguide.name"
        :href="playguide.url"
        target="_blank"
        rel="noopener noreferrer"
        variant="outlined"
        append-icon="mdi-open-in-new"
      >
        {{ playguide.name }}
      </v-btn>
    </div>
  </section>
</template>

<script setup lang="ts">
const { tickets, playguides } = useFestivalData()
</script>

<style scoped lang="scss">
.content-section {
  padding-top: 80px;
  scroll-margin-top: 80px;
}

.ticket-list {
  border-top: 1px solid var(--color-border-default);
}

.ticket-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 32px;
  align-items: center;
  padding: 28px 0;
  border-bottom: 1px solid var(--color-border-default);
}

.ticket-item--soldout {
  opacity: 0.6;
}

.ticket-item__name {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
}

.ticket-item__note {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.ticket-item__action {
  display: grid;
  justify-items: end;
  min-width: 180px;
}

.ticket-item__price {
  margin: 0 0 12px;
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
}

.ticket-item__currency {
  margin-right: 2px;
  font-size: 15px;
}

.ticket-item__tax {
  margin-left: 4px;
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 400;
}

.playguide {
  margin-top: 40px;
  padding: 24px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-card);
}

.playguide__title {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
}

@media (max-width: 480px) {
  .ticket-item {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .ticket-item__action {
    justify-items: stretch;
    width: 100%;
  }

  .ticket-item__price {
    text-align: left;
  }
}
</style>
