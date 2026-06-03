<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div style="max-width: 400px; margin: 60px auto;">
        <h1 style="font-weight: 800; color: #8a1538;">Recuperar Senha</h1>
        <p style="color: #666; margin-bottom: 30px;">Digite seu e-mail cadastrado para receber as instruções de redefinição.</p>

        <ion-item lines="full">
          <ion-label position="floating">E-mail</ion-label>
          <ion-input v-model="email" type="email"></ion-input>
        </ion-item>

        <ion-button expand="block" style="margin-top: 30px;" @click="handleReset">Enviar E-mail</ion-button>
        <ion-button expand="block" fill="clear" @click="$router.back()">Voltar para Login</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton, alertController } from '@ionic/vue';
import { useAuth } from '../composables/useAuth';
import { useRouter } from 'vue-router';

const email = ref('');
const { resetarSenha } = useAuth();
const router = useRouter();

const handleReset = async () => {
  if (email.value.trim() === '') {
    const alert = await alertController.create({
      header: 'Atenção',
      message: 'Por favor, digite seu e-mail.',
      buttons: ['OK']
    });
    await alert.present();
    return;
  }

  resetarSenha(email.value);
  const alert = await alertController.create({
    header: 'E-mail Enviado',
    message: 'Se este e-mail estiver cadastrado, você receberá um link em breve.',
    buttons: ['OK']
  });
  await alert.present();
  router.push('/login');
};
</script>
