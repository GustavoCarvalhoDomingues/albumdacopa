<template>
  <ion-card :class="{ 'collected': sticker.collected }">
    <img :src="sticker.image" />
    <ion-card-header>
      <ion-card-title>{{ sticker.name }}</ion-card-title>
      <ion-card-subtitle>{{ sticker.team }}</ion-card-subtitle>
    </ion-card-header>
    <ion-card-content>
      <ion-button expand="block" :color="sticker.collected ? 'success' : 'primary'" @click="$emit('toggle', sticker.id)">
        {{ sticker.collected ? 'Coletada' : 'Marcar' }}
      </ion-button>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton } from '@ionic/vue';
defineProps(['sticker']);
defineEmits(['toggle']);
</script>

<style scoped>
ion-card { border-radius: 12px; margin: 8px; }
img { height: 100px; width: 100%; object-fit: contain; padding: 10px; background: #eee; }
.collected { border: 2px solid var(--ion-color-success); }
</style>
