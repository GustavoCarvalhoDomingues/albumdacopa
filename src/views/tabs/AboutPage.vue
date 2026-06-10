<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Sobre o App</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div style="text-align: center; margin-top: 40px; margin-bottom: 40px;">
        <ion-icon :icon="informationCircleOutline" color="primary" style="font-size: 80px;"></ion-icon>
        <h2 style="font-weight: 800;">Álbum da Copa</h2>
        <p style="color: #666;">Versão 1.0.0</p>
      </div>

      <ion-list lines="full">
        <ion-item button @click="openLink('termo-de-uso')">
          <ion-icon slot="start" :icon="documentTextOutline"></ion-icon>
          <ion-label>Termos de Uso</ion-label>
          <ion-icon slot="end" :icon="chevronForwardOutline" size="small"></ion-icon>
        </ion-item>

        <ion-item button @click="openLink('privacidade')">
          <ion-icon slot="start" :icon="shieldCheckmarkOutline"></ion-icon>
          <ion-label>Política de Privacidade</ion-label>
          <ion-icon slot="end" :icon="chevronForwardOutline" size="small"></ion-icon>
        </ion-item>
      </ion-list>

      <div style="text-align: center; margin-top: 40px;">
        <p style="font-size: 12px; color: #999;">© 2024 Álbum da Copa Inc.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonLabel, IonIcon, alertController 
} from '@ionic/vue';
import { 
  informationCircleOutline, documentTextOutline, 
  shieldCheckmarkOutline, chevronForwardOutline 
} from 'ionicons/icons';

const openLink = async (tipo: string) => {
  const alert = await alertController.create({
    header: tipo === 'privacidade' ? 'Privacidade' : 'Termos de Uso',
    message: 'Este link redirecionaria para os termos oficiais do aplicativo.',
    buttons: ['Entendido']
  });
  await alert.present();
};
</script>
