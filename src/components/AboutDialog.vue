<template>
  <q-dialog transition-show="jump-up" transition-hide="jump-down">
    <q-card class="q-pa-sm full-width">
      <q-card-section>
        <div class="text-h5 text-bold">About</div>
      </q-card-section>

      <q-card-section class="q-pt-none scroll" style="max-height: 60vh">
        <p>IT'S USELESS WEB!<br><em>{{ description.replace("IT'S USELESS WEB!", '') }}</em></p>
        <p>
          <strong>{{ productName }}</strong> version {{ version }} ({{ build }})<br>
          Created with <span class="text-red">&#9829;</span> by
          <a href="https://linktr.ee/cellicom" target="_blank" rel="noopener" class="text-bold">cellicom</a>
        </p>

        <div class="text-subtitle1 text-bold">Disclaimer</div>
        <p>
          This is an unofficial, non-commercial fan project, made for fun.
          It is not affiliated with, sponsored or endorsed by the rights holders.
        </p>
        <p>
          <em>JoJo's Bizarre Adventure</em>, Dio Brando, and all related characters, names and
          artwork are &copy; Hirohiko Araki / Lucky Land Communications, Shueisha and the
          JoJo's animation production committee (animation by David Production).
          All rights belong to their respective owners.
          The licenses listed below do not cover this material.
        </p>
        <p>
          Rights holders who want some content removed can get in touch through
          <a href="https://linktr.ee/cellicom" target="_blank" rel="noopener">linktr.ee/cellicom</a>.
        </p>
        <p>
          The app is provided "as is", without warranty of any kind. The author is not liable
          for any damage arising from its use. The elapsed time shown is not a precision timer.
        </p>

        <div class="text-subtitle1 text-bold">Privacy</div>
        <p>
          The web version uses Vercel Web Analytics, which records anonymous, aggregated usage
          statistics (such as pages visited, country, device and browser) without cookies.
          See the
          <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener">Vercel Analytics privacy policy</a>.
          The Android app does not use it.
        </p>

        <div class="text-subtitle1 text-bold">Project license</div>
        <p>
          &copy; 2020-2026 cellicom. You are free to use, copy, modify and share this
          project. It is provided "as is", without warranty of any kind. A credit to the
          author is appreciated, but not required.
        </p>

        <div class="text-subtitle1 text-bold">Open source licenses</div>

        <div class="text-bold q-mt-sm">MIT License</div>
        <ul>
          <li>Vue.js &ndash; Copyright (c) 2018-present, Yuxi (Evan) You</li>
          <li>Vue Router &ndash; Copyright (c) 2019-present Eduardo San Martin Morote</li>
          <li>Quasar Framework &ndash; Copyright (c) 2015-present Razvan Stoenescu</li>
          <li>Quasar Extras &ndash; Copyright (c) 2017-present Razvan Stoenescu</li>
          <li>number-to-words &ndash; Copyright (c) 2015 Martin Eneqvist</li>
        </ul>
        <p>
          Permission is hereby granted, free of charge, to any person obtaining a copy of this
          software and associated documentation files (the "Software"), to deal in the Software
          without restriction, including without limitation the rights to use, copy, modify,
          merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
          permit persons to whom the Software is furnished to do so, subject to the following
          conditions:
        </p>
        <p>
          The above copyright notice and this permission notice shall be included in all copies
          or substantial portions of the Software.
        </p>
        <p>
          THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
          INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
          PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
          HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
          CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE
          OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
        </p>

        <div class="text-bold">Apache License 2.0</div>
        <ul>
          <li>Roboto font &ndash; Google</li>
          <li>Material Icons &ndash; Google</li>
          <li>Apache Cordova and cordova-android (Android app) &ndash; The Apache Software Foundation</li>
        </ul>
        <p>
          Full text:
          <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener">apache.org/licenses/LICENSE-2.0</a>
        </p>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn v-close-popup label="Yare Yare" color="yellow" text-color="black" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { build, description, productName, version } from '../../package.json'

export default {
  name: 'AboutDialog',
  data () {
    return { build, description, productName, version }
  }
}
</script>
