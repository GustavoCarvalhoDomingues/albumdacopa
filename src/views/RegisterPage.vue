<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div style="max-width: 400px; margin: 40px auto;">
        <h1 style="font-weight: 800; color: #8a1538;">Criar Conta</h1>
        
        <ion-item lines="full">
          <ion-label position="floating">Nome Completo</ion-label>
          <ion-input v-model="name"></ion-input>
        </ion-item>

        <ion-item lines="full">
          <ion-label position="floating">E-mail</ion-label>
          <ion-input v-model="email" type="email"></ion-input>
        </ion-item>

        <ion-item lines="full">
          <ion-label position="floating">Senha</ion-label>
          <ion-input v-model="password" type="password"></ion-input>
        </ion-item>

        <ion-button expand="block" style="margin-top: 20px;" @click="handleRegister">Cadastrar e Entrar</ion-button>
        <ion-button expand="block" fill="clear" @click="$router.back()">Voltar</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton, alertController } from '@ionic/vue';
import { useAuth } from '../composables/useAuth';
import { useRouter } from 'vue-router';

const name = ref('');
const email = ref('');
const password = ref('');
const { cadastrar, login } = useAuth();
const router = useRouter();

const handleRegister = async () => {
  if (name.value && email.value && password.value) {
    const result = cadastrar({ 
      name: name.value, 
      email: email.value, 
      password: password.value 
    });

    if (result.success) {
      login(email.value, password.value);
      router.push('/tabs/home');
    } else {
      const alert = await alertController.create({
        header: 'Erro',
        message: result.message,
        buttons: ['OK']
      });
      await alert.present();
    }
  } else {
    const alert = await alertController.create({
      header: 'Atenção',
      message: 'Preencha todos os campos para cadastrar.',
      buttons: ['OK']
    });
    await alert.present();
  }
};
</script>
