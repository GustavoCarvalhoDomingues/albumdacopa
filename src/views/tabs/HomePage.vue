<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Início</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div style="margin: 20px 0;">
        <h1 style="font-size: 24px; font-weight: 800; color: var(--ion-color-primary);">
          Olá, {{ user?.name || 'Colecionador' }}! 👋
        </h1>
        <p style="color: #666;">Veja seu progresso no álbum.</p>
      </div>

      <ion-card style="border-radius: 16px; margin: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
        <ion-card-content>
          <div style="display: flex; justify-content: space-around; text-align: center; padding: 10px 0;">
            <div>
              <h2 style="font-size: 24px; font-weight: 800; margin: 0;">{{ totalStickers }}</h2>
              <p style="font-size: 12px; color: #999;">TOTAL</p>
            </div>
            <div style="width: 1px; background: #eee;"></div>
            <div>
              <h2 style="font-size: 24px; font-weight: 800; margin: 0; color: var(--ion-color-success);">{{ collectedCount }}</h2>
              <p style="font-size: 12px; color: #999;">COLETADAS</p>
            </div>
          </div>
          
          <div style="margin-top: 20px;">
            <p style="font-size: 14px; font-weight: 600; margin-bottom: 8px;">
              Conclusão: {{ totalStickers > 0 ? Math.round((collectedCount / totalStickers) * 100) : 0 }}%
            </p>
            <ion-progress-bar :value="totalStickers > 0 ? collectedCount / totalStickers : 0" color="success"></ion-progress-bar>
          </div>
        </ion-card-content>
      </ion-card>

      <div style="margin-top: 30px;">
        <ion-button expand="block" @click="$router.push('/tabs/album')">
          <ion-icon slot="start" :icon="imagesOutline"></ion-icon>
          Ver Minhas Figurinhas
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardContent, IonProgressBar, IonButton, IonIcon 
} from '@ionic/vue';
import { imagesOutline } from 'ionicons/icons';
import { useAuth } from '../../composables/useAuth';
import { useAlbum } from '../../composables/useAlbum';

const { user } = useAuth();
const { totalStickers, collectedCount } = useAlbum();
</script>
