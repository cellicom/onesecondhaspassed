<template>
  <q-page class="flex flex-center bg-dio" :style="seconds > 0 ? 'background-image: url(\'./dio.jpg\')' : 'background-image: none;'">
      <template v-if="seconds > 0">
        <div class="q-pa-md absolute-bottom bg-subtitle">
          <div class="text-h6 q-mb-sm text-center text-white">{{ secondsHasPassed() }}</div>
        </div>
      </template>
  </q-page>
</template>

<script>
import converter from 'number-to-words'
export default {
  name: 'Home',
  data () {
    return {
      a: ['', 'one ', 'two ', 'three ', 'four ', 'five ', 'six ', 'seven ', 'eight ', 'nine ', 'ten ', 'eleven ', 'twelve ', 'thirteen ', 'fourteen ', 'fifteen ', 'sixteen ', 'seventeen ', 'eighteen ', 'nineteen '],
      b: ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'],
      timer: null,
      start: '',
      seconds: 0
    }
  },
  mounted () {
    this.initApp()
  },
  methods: {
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
      this.start = new Date()
      this.timer = setInterval(function () {
        console.log('seconds', me.seconds)
        me.seconds = me.seconds + 1
        me.$forceUpdate()
      }, 1000)
    }
  }
}

</script>
