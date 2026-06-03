<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meu Álbum</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <ion-searchbar v-model="searchQuery" placeholder="Buscar jogador..."></ion-searchbar>
      
      <div style="background: #f4f4f4; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
        <p>Progresso: {{ collectedCount }} / {{ totalStickers }}</p>
        <ion-progress-bar :value="collectedCount / totalStickers"></ion-progress-bar>
      </div>

      <ion-segment v-model="filterType">
        <ion-segment-button value="todas">Todas</ion-segment-button>
        <ion-segment-button value="coletadas">Coletadas</ion-segment-button>
      </ion-segment>

      <ion-grid>
        <ion-row>
          <ion-col size="6" v-for="sticker in filteredStickers" :key="sticker.id">
            <sticker-card :sticker="sticker" @toggle="toggleSticker"></sticker-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonSegment, IonSegmentButton, IonGrid, IonRow, IonCol, IonProgressBar } from '@ionic/vue';
import StickerCard from '../../components/StickerCard.vue';
import { useAlbum } from '../../composables/useAlbum';

const searchQuery = ref('');
const filterType = ref('todas');
const { totalStickers, collectedCount, filterStickers, toggleSticker } = useAlbum();

const filteredStickers = computed(() => filterStickers(searchQuery.value, filterType.value));
</script>
