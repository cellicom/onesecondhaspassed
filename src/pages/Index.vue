<template>
  <q-page class="flex flex-center bg-dio overflow-hidden" style="background-image: url('./dio.jpg');">
      <q-toolbar class="fixed-top bg-transparent full-width">
        <q-btn
          @click="menacing = !menacing"
          color="yellow"
          flat
          icon="img:menacing_icon_single_yellow.png"
          aria-label="Toggle menacing effect"
          >
        </q-btn>
        <q-btn
          @click="about = true"
          color="yellow"
          flat
          icon="info"
          aria-label="About">
        </q-btn>
        <!--
        <q-btn
          color="yellow"
          flat
          icon="facebook"
          @click="openURL(link.facebook)">
        </q-btn>
        <q-btn
          color="yellow"
          flat
          icon="mdi-twitter"
          @click="openURL(link.twitter)">
        </q-btn>
        -->
        <q-btn
          color="yellow"
          flat
          icon="share"
          aria-label="Share"
          @click="doShare(link.url)">
        </q-btn>
        <!--
        <q-btn
          color="yellow"
          flat
          icon="mdi-google-play"
          @click="openURL(link.playstore)">
        </q-btn>
        -->
      </q-toolbar>
      <template v-if="seconds > 0">
        <div class="absolute menacing" v-if="menacing">
          <img src="menacing.png">
        </div>
        <div class="q-pa-md absolute-bottom bg-subtitle">
          <div class="text-h6 q-mb-sm text-center text-white">{{ sentence }}</div>
        </div>
      </template>

    <about-dialog v-model="about" />
  </q-page>
</template>

<script>
import { copyToClipboard, openURL } from 'quasar'
import converter from 'number-to-words'
import AboutDialog from '../components/AboutDialog.vue'

export default {
  name: 'HomePage',
  components: { AboutDialog },
  data () {
    return {
      about: false,
      menacing: true,
      link: {
        playstore: 'https://play.google.com/store/apps/details?id=online.onesecondhaspassed.app',
        url: 'https://onesecondhaspassed.vercel.app',
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=https%3A//onesecondhaspassed.vercel.app',
        twitter: 'https://twitter.com/intent/tweet?text=IT\'S%20USELESS%20WEB!%20MUDA%20MUDA%20MUDA%20MUDA%20MUDA%20ON%20https%3A//onesecondhaspassed.vercel.app'
      },
      seconds: 0
    }
  },
  computed: {
    sentence () {
      const unit = this.seconds === 1 ? 'second has' : 'seconds have'
      return `${converter.toWords(this.seconds)} ${unit} passed.`
    }
  },
  mounted () {
    console.log("%cIT'S USELESS!", 'color:white; font-size: 4em; font-weight: bold;')
    // Read the clock: background tabs throttle timers, so counting ticks drifts.
    const start = Date.now()
    this.timer = setInterval(() => {
      this.seconds = Math.floor((Date.now() - start) / 1000)
    }, 200)
  },
  beforeUnmount () {
    clearInterval(this.timer)
  },
  methods: {
    openURL,
    doShare (url) {
      this.share('IT\'S USELESS WEB!', 'IT\'S USELESS WEB! MUDA MUDA MUDA MUDA MUDA', url)
    },
    share (title, text, url) {
      if (navigator.share) {
        navigator.share({ title, text, url })
          .catch((error) => console.log('Error sharing', error))
        return
      }
      copyToClipboard(url)
        .then(() => this.notify('URL copied to clipboard!', 'Now share it with your friends, HORA!'))
        .catch(() => this.notify('Copy failed', url))
    },
    notify (message, caption) {
      this.$q.notify({
        message,
        caption,
        multiLine: true,
        timeout: 5000,
        color: 'black',
        textColor: 'yellow',
        classes: 'full-width',
        position: 'top'
      })
    }
  }
}
</script>
