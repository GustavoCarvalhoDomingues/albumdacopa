<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div style="text-align: center; max-width: 400px; margin: 60px auto;">
        <ion-icon :icon="trophyOutline" color="primary" style="font-size: 80px;"></ion-icon>
        <h1 style="font-weight: 800; color: #8a1538;">Álbum da Copa</h1>
        
        <ion-item lines="full" style="margin-top: 30px;">
          <ion-label position="floating">E-mail</ion-label>
          <ion-input v-model="email" type="email"></ion-input>
        </ion-item>
        
        <ion-item lines="full">
          <ion-label position="floating">Senha</ion-label>
          <ion-input v-model="password" type="password"></ion-input>
        </ion-item>

        <ion-button expand="block" style="margin-top: 30px;" @click="handleLogin">Entrar</ion-button>
        <ion-button expand="block" fill="clear" @click="$router.push('/register')">Criar nova conta</ion-button>
        <!-- BOTÃO ADICIONADO AQUI -->
        <ion-button expand="block" fill="clear" color="medium" @click="$router.push('/reset-password')">Esqueci a senha</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, alertController } from '@ionic/vue';
import { trophyOutline } from 'ionicons/icons';
import { useAuth } from '../composables/useAuth';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const { login } = useAuth();
const router = useRouter();

const handleLogin = async () => {
  if (!email.value || !password.value) {
    const alert = await alertController.create({
      header: 'Atenção',
      message: 'Preencha todos os campos.',
      buttons: ['OK']
    });
    await alert.present();
    return;
  }

  const result = login(email.value, password.value);
  if (result.success) {
    router.push('/tabs/home');
  } else {
    const alert = await alertController.create({
      header: 'Erro',
      message: result.message,
      buttons: ['OK']
    });
    await alert.present();
  }
};
</script>
