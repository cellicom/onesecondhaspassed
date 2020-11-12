<template>
  <q-page class="flex flex-center bg-dio" :style="seconds > 0 ? 'background-image: none; url(\'./dio.jpg\')' : 'background-image: none;'">
      <q-toolbar class="fixed-top bg-transparent full-width">
        <q-btn
          @click="info()"
          color="yellow"
          flat
          icon="info">
        </q-btn>
        <q-btn
          color="yellow"
          flat
          icon="facebook"
          @click="open(link.facebook)">
        </q-btn>
        <q-btn
          color="yellow"
          flat
          icon="twitter"
          @click="open(link.twitter)">
        </q-btn>
        <q-btn
          color="yellow"
          flat
          icon="share"
          @click="copyToClipboard(link.url)">
        </q-btn>
      </q-toolbar>
      <template v-if="seconds > 0">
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
          <q-btn v-if="customAlert.other !== null" :label="customAlert.other" color="primary" @click="otherCallback()" />
          <q-btn :label="customAlert.ok" color="positive" @click="customAlert.show = false" />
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
      link: {
        url: 'http://onesecondhaspassed.online',
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=http%3A//onesecondhaspassed.online',
        twitter: 'https://twitter.com/intent/tweet?text=IT\'S%20USELESS%20WEB!%20MUDA%20MUDA%20MUDA%20MUDA%20MUDA%20ON%20http%3A//onesecondhaspassed.online'
      },
      customAlert: {
        show: false,
        title: '',
        msg: '',
        ok: 'OK',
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
      return this.translateNumber() + ' ' + this.getSecondsString() + ' has passed.'
    },
    getSecondsString () {
      if (this.seconds === 1) {
        return 'second'
      } else {
        return 'seconds'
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

      console.log(this.app)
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
      let msg = '<strong class="text-h6">' + this.app.name + '</strong>'
      msg += '<br>' + 'version.' + this.app.version + ' (' + this.app.build + ')'
      msg += '<br><br>created by: <a href="mailto:marano.angelo@gmail.com">Angelo Marano</a>'
      let title = this.app.subname
      this.doAlertHtml(msg, title)
    }
  }
}

</script>
