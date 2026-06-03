<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Perfil</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div style="text-align: center; padding: 30px;">
        <ion-icon :icon="personCircleOutline" style="font-size: 80px; color: var(--ion-color-primary);"></ion-icon>
        <h2>{{ user?.name || 'Usuário' }}</h2>
        <p>{{ user?.email }}</p>
      </div>
      <ion-button expand="block" color="danger" @click="handleLogout">Sair do App</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton } from '@ionic/vue';
import { personCircleOutline } from 'ionicons/icons';
import { useAuth } from '../../composables/useAuth';
import { useRouter } from 'vue-router';

const { user, logout } = useAuth();
const router = useRouter();

const handleLogout = () => {
  logout();
  router.push('/login');
};
</script>
