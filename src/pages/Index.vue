<template>
  <q-page class="flex flex-center bg-dio overflow-hidden" style="background-image: url('./dio.jpg');">
      <q-toolbar class="fixed-top bg-transparent full-width">
        <q-btn
          @click="menacing = !menacing"
          color="yellow"
          flat
          icon="img:menacing_icon_single_yellow.png"
          >
        </q-btn>
        <q-btn
          @click="info()"
          color="yellow"
          flat
          icon="info">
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
          <div class="text-h6 q-mb-sm text-center text-white">{{ secondsHasPassed() }}</div>
        </div>
      </template>

    <q-dialog v-model="customAlert.show" persistent transition-show="jump-up" transition-hide="jump-down" id="customAlert">
      <q-card class="q-pa-md full-width">
        <q-card-section>
          <div class="text-h5 text-bold q-mb-md f-atma" v-html="customAlert.title"></div>
        </q-card-section>

        <q-card-section class="q-pt-none" v-html="customAlert.msg"></q-card-section>

        <q-card-actions align="right">
          <q-btn v-if="customAlert.other !== null" :label="customAlert.other" color="dark" text-color="white" @click="otherCallback()" />
          <q-btn :label="customAlert.ok" color="yellow" text-color="black" @click="customAlert.show = false" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script>
import { openURL } from 'quasar'
import { version, productName, description, build, author, cordovaId } from '../../package.json'
import converter from 'number-to-words'
export default {
  name: 'Home',
  data () {
    return {
      app: {},
      menacing: true,
      link: {
        playstore: 'https://play.google.com/store/apps/details?id=online.onesecondhaspassed.app',
        donate: 'https://www.paypal.com/paypalme/cellicom',
        url: 'http://onesecondhaspassed.online',
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=http%3A//onesecondhaspassed.online',
        twitter: 'https://twitter.com/intent/tweet?text=IT\'S%20USELESS%20WEB!%20MUDA%20MUDA%20MUDA%20MUDA%20MUDA%20ON%20http%3A//onesecondhaspassed.online'
      },
      customAlert: {
        show: false,
        title: '',
        msg: '',
        ok: 'Yare Yare',
        other: null,
        otherCallback: function () {}
      },
      timer: null,
      start: '',
      seconds: 0
    }
  },
  mounted () {
    console.log("%cIT'S USELESS!", 'color:white; font-size: 4em; font-weight: bold;')
    this.initApp()
  },
  methods: {
    openURL,
    secondsHasPassed () {
      return this.translateNumber() + ' ' + this.getSecondsString() + ' passed.'
    },
    getSecondsString () {
      if (this.seconds === 1) {
        return 'second has'
      } else {
        return 'seconds have'
      }
    },
    translateNumber () {
      return converter.toWords(this.seconds)
    },
    initApp () {
      let me = this

      this.app.version = version
      this.app.name = productName
      this.app.subname = description
      this.app.build = build
      this.app.creator = author
      this.app.cordovaId = cordovaId

      this.start = new Date()
      this.timer = setInterval(function () {
        me.seconds = me.seconds + 1
        me.$forceUpdate()
      }, 1000)
    },
    doAlertHtml (msg, title, other, otherCallback) {
      if (typeof title === 'undefined') {
        title = this.app.name
      }
      if (typeof msg === 'undefined') {
        msg = 'Qualcosa è andato storto.'
      }
      this.customAlert.title = title
      this.customAlert.msg = msg
      this.customAlert.show = true
      if (typeof other !== 'undefined') {
        this.customAlert.other = other
      }
      if (typeof otherCallback !== 'undefined') {
        this.customAlert.otherCallback = otherCallback
      }
      this.$forceUpdate()
    },
    otherCallback () {
      if (this.customAlert) {
        this.customAlert.show = false
        this.customAlert.otherCallback()
      }
    },
    info () {
      let me = this
      let msg = ''
      msg += '' + this.app.subname.replace('!', '!<br><em>') + '</em>'
      msg += '<br><br><strong>' + this.app.name + '</strong> version ' + this.app.version + ' (' + this.app.build + ')'
      msg += '<br><br>Coded with <span style="color: red">&#9829;</span> by : <a href="mailto:marano.angelo@gmail.com" class="text-bold">Angelo Marano</a>'
      msg += '<br><br><em>All rights reserved to Hirohiko Araki, Lucky Land & David Productions</em>'
      let title = 'About'
      let other = '🍺 Donate'
      let otherFunction = function () {
        me.openURL(me.link.donate)
      }
      this.doAlertHtml(msg, title, other, otherFunction)
    },
    copyStringToClipboard (str) {
      // Create new element
      var el = document.createElement('textarea')
      // Set value (string to be copied)
      el.value = str
      // Set non-editable to avoid focus and move outside of view
      el.setAttribute('readonly', '')
      el.style = { position: 'absolute', left: '-9999px' }
      document.body.appendChild(el)
      // Select text inside element
      el.select()
      // Copy text to clipboard
      document.execCommand('copy')
      // Remove temporary element
      document.body.removeChild(el)
    },
    doShare (url) {
      let title = 'IT\'S USELESS WEB!'
      let msg = 'IT\'S USELESS WEB! MUDA MUDA MUDA MUDA MUDA'
      this.share(title, msg, url)
    },
    share (title, text, url) {
      if (navigator.share) {
        navigator.share({
          title: title,
          text: text,
          url: url
        })
          .then(() => console.log('Successful share'))
          .catch((error) => console.log('Error sharing', error))
      } else {
        this.copyStringToClipboard(url)
        let options = {
          // only required parameter is the message:
          message: 'URL copied to clipboard!',
          title: null,
          multiLine: true,
          timeout: 5000, // in milliseconds; 0 means no timeout
          color: 'black',
          textColor: 'yellow', // if default 'white' doesn't fit
          icon: null,
          avatar: null,
          caption: 'Now share it with your friends, HORA!',
          classes: 'full-width',
          position: 'top', // 'top', 'left', 'bottom-left' etc.
          closeBtn: false, // or string as button message e.g. 'dismiss',
          actions: null // [ { label: 'Apri', handler: () => console.log('Clicked on a notification handler') } ]
        }
        mainVue.$q.notify(options)
      }
    }
  }
}

</script>
