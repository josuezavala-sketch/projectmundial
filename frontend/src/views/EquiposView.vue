<template>
  <div class="space-y-6">
    <h1 class="text-4xl font-bold text-world-blue">👥 Equipos</h1>

    <div v-if="error" class="card bg-world-red text-white">
      <p class="text-lg">❌ {{ error }}</p>
    </div>

    <LoadingSpinner v-if="cargando" message="Cargando equipos..." />

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="equipo in equipos"
        :key="equipo.id"
        class="card-hover p-6 bg-white rounded-3xl shadow-lg transition hover:-translate-y-1"
      >
        <div class="flex justify-between items-start mb-4 gap-4">
          <div>
            <h3 class="text-xl font-bold text-world-blue">{{ equipo.nombre }}</h3>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-semibold">Código:</span> {{ equipo.codigo || 'N/A' }}
            </p>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-semibold">Confederación:</span> {{ equipo.confederacion }}</p>
            <p class="text-sm text-gray-600">
              <span class="font-semibold">Formación:</span>
              {{ equipo.formacionDetalle?.esquema || equipo.formacion || '4-3-3' }}
            </p>
          </div>
          <span class="badge badge-gold text-sm">{{ equipo.grupo }}</span>
        </div>

        <div class="flex items-center justify-between gap-4 mb-4">
          <p class="text-sm font-semibold text-world-blue">Jugadores</p>
          <button
            class="px-4 py-2 rounded-full bg-world-blue text-white text-sm hover:bg-blue-700"
            @click="toggleEquipo(equipo.id)"
          >
            {{ selectedEquipoId === equipo.id ? 'Ocultar' : 'Ver jugadores' }}
          </button>
        </div>

        <div v-if="selectedEquipoId === equipo.id" class="space-y-3">
          <div
            v-for="jugador in getPlayers(equipo)"
            :key="jugador.nombre"
            class="rounded-2xl border border-slate-200 p-3 bg-slate-50"
          >
            <div class="flex justify-between items-center gap-2">
              <p class="text-sm font-semibold text-gray-800">#{{ jugador.numero }} {{ jugador.nombre }}</p>
              <span class="text-xs text-blue-700 font-semibold">{{ jugador.posicion }}</span>
            </div>
          </div>
          <p v-if="getPlayers(equipo).length === 0" class="text-sm text-gray-500">Sin jugadores registrados</p>
        </div>
      </div>
    </div>

    <div v-if="!cargando && equipos.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">No se encontraron equipos.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { apiService } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const equipos = ref([])
const error = ref(null)
const selectedEquipoId = ref(null)
const cargando = ref(true)

onMounted(async () => {
  try {
    const response = await apiService.getEquipos()
    equipos.value = response.data || []
  } catch (err) {
    error.value = 'Error al cargar equipos'
    console.error(err)
  } finally {
    cargando.value = false
  }
})

const playersByCode = {
  USA: [
    { nombre: 'Matt Turner', numero: 1, posicion: 'Portero' },
    { nombre: 'Sergiño Dest', numero: 2, posicion: 'Defensa' },
    { nombre: 'Tyler Adams', numero: 4, posicion: 'Mediocampista' },
    { nombre: 'Weston McKennie', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Christian Pulisic', numero: 10, posicion: 'Delantero' },
    { nombre: 'Brenden Aaronson', numero: 11, posicion: 'Mediocampista' }
  ],
  COL: [
    { nombre: 'David Ospina', numero: 1, posicion: 'Portero' },
    { nombre: 'Juan Cuadrado', numero: 7, posicion: 'Defensa' },
    { nombre: 'James Rodríguez', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Luis Díaz', numero: 11, posicion: 'Delantero' },
    { nombre: 'Davinson Sánchez', numero: 4, posicion: 'Defensa' },
    { nombre: 'Jefferson Lerma', numero: 16, posicion: 'Mediocampista' }
  ],
  KOR: [
    { nombre: 'Kim Seung-gyu', numero: 1, posicion: 'Portero' },
    { nombre: 'Kim Min-jae', numero: 3, posicion: 'Defensa' },
    { nombre: 'Son Heung-min', numero: 7, posicion: 'Delantero' },
    { nombre: 'Hwang Hee-chan', numero: 10, posicion: 'Delantero' },
    { nombre: 'Lee Kang-in', numero: 11, posicion: 'Mediocampista' },
    { nombre: 'Hwang In-beom', numero: 8, posicion: 'Mediocampista' }
  ],
  MAR: [
    { nombre: 'Yassine Bounou', numero: 1, posicion: 'Portero' },
    { nombre: 'Achraf Hakimi', numero: 2, posicion: 'Defensa' },
    { nombre: 'Sofyan Amrabat', numero: 4, posicion: 'Mediocampista' },
    { nombre: 'Azzedine Ounahi', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Youssef En-Nesyri', numero: 9, posicion: 'Delantero' },
    { nombre: 'Nayef Aguerd', numero: 5, posicion: 'Defensa' }
  ],
  MEX: [
    { nombre: 'Guillermo Ochoa', numero: 13, posicion: 'Portero' },
    { nombre: 'Hirving Lozano', numero: 11, posicion: 'Delantero' },
    { nombre: 'Raúl Jiménez', numero: 9, posicion: 'Delantero' },
    { nombre: 'Edson Álvarez', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Jesús Gallardo', numero: 3, posicion: 'Defensa' },
    { nombre: 'César Montes', numero: 18, posicion: 'Defensa' }
  ],
  ECU: [
    { nombre: 'Alexander Domínguez', numero: 1, posicion: 'Portero' },
    { nombre: 'Pervis Estupiñán', numero: 3, posicion: 'Defensa' },
    { nombre: 'Moisés Caicedo', numero: 21, posicion: 'Mediocampista' },
    { nombre: 'Enner Valencia', numero: 11, posicion: 'Delantero' },
    { nombre: 'Félix Torres', numero: 4, posicion: 'Defensa' },
    { nombre: 'Michael Estrada', numero: 9, posicion: 'Delantero' }
  ],
  JPN: [
    { nombre: 'Shuichi Gonda', numero: 1, posicion: 'Portero' },
    { nombre: 'Takehiro Tomiyasu', numero: 5, posicion: 'Defensa' },
    { nombre: 'Takefusa Kubo', numero: 14, posicion: 'Mediocampista' },
    { nombre: 'Takumi Minamino', numero: 18, posicion: 'Delantero' },
    { nombre: 'Maya Yoshida', numero: 22, posicion: 'Defensa' },
    { nombre: 'Yuya Osako', numero: 9, posicion: 'Delantero' }
  ],
  UKR: [
    { nombre: 'Georgiy Bushchan', numero: 1, posicion: 'Portero' },
    { nombre: 'Andriy Yarmolenko', numero: 7, posicion: 'Delantero' },
    { nombre: 'Oleksandr Zinchenko', numero: 11, posicion: 'Defensa' },
    { nombre: 'Mykhailo Mudryk', numero: 10, posicion: 'Delantero' },
    { nombre: 'Ruslan Malinovskyi', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Roman Yaremchuk', numero: 19, posicion: 'Delantero' }
  ],
  CAN: [
    { nombre: 'Milan Borjan', numero: 1, posicion: 'Portero' },
    { nombre: 'Alphonso Davies', numero: 19, posicion: 'Defensa' },
    { nombre: 'Jonathan David', numero: 20, posicion: 'Delantero' },
    { nombre: 'Cyle Larin', numero: 9, posicion: 'Delantero' },
    { nombre: 'Tajon Buchanan', numero: 11, posicion: 'Delantero' },
    { nombre: 'Stephen Eustaquio', numero: 6, posicion: 'Mediocampista' }
  ],
  URU: [
    { nombre: 'Fernando Muslera', numero: 1, posicion: 'Portero' },
    { nombre: 'José María Giménez', numero: 2, posicion: 'Defensa' },
    { nombre: 'Darwin Núñez', numero: 9, posicion: 'Delantero' },
    { nombre: 'Federico Valverde', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Rodrigo Bentancur', numero: 14, posicion: 'Mediocampista' },
    { nombre: 'Ronald Araújo', numero: 4, posicion: 'Defensa' }
  ],
  AUS: [
    { nombre: 'Mathew Ryan', numero: 1, posicion: 'Portero' },
    { nombre: 'Aaron Mooy', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Tom Rogic', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Mathew Leckie', numero: 14, posicion: 'Delantero' },
    { nombre: 'Jamie Maclaren', numero: 9, posicion: 'Delantero' },
    { nombre: 'Aziz Behich', numero: 2, posicion: 'Defensa' }
  ],
  JAM: [
    { nombre: 'Andre Blake', numero: 1, posicion: 'Portero' },
    { nombre: 'Leon Bailey', numero: 7, posicion: 'Delantero' },
    { nombre: 'Bobby De Cordova-Reid', numero: 10, posicion: 'Delantero' },
    { nombre: 'Kemar Lawrence', numero: 3, posicion: 'Defensa' },
    { nombre: 'Duwayne Kerr', numero: 12, posicion: 'Portero' },
    { nombre: 'Nicholas Hamilton', numero: 11, posicion: 'Delantero' }
  ],
  ARG: [
    { nombre: 'Emiliano Martínez', numero: 1, posicion: 'Portero' },
    { nombre: 'Lionel Messi', numero: 10, posicion: 'Delantero' },
    { nombre: 'Ángel Di María', numero: 11, posicion: 'Delantero' },
    { nombre: 'Lautaro Martínez', numero: 9, posicion: 'Delantero' },
    { nombre: 'Rodrigo De Paul', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Nicolás Otamendi', numero: 19, posicion: 'Defensa' }
  ],
  FRA: [
    { nombre: 'Hugo Lloris', numero: 1, posicion: 'Portero' },
    { nombre: 'Kylian Mbappé', numero: 10, posicion: 'Delantero' },
    { nombre: 'Antoine Griezmann', numero: 7, posicion: 'Delantero' },
    { nombre: 'Paul Pogba', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Raphaël Varane', numero: 4, posicion: 'Defensa' },
    { nombre: 'Olivier Giroud', numero: 9, posicion: 'Delantero' }
  ],
  KSA: [
    { nombre: 'Mohammed Al-Owais', numero: 1, posicion: 'Portero' },
    { nombre: 'Salem Al-Dawsari', numero: 10, posicion: 'Delantero' },
    { nombre: 'Salman Al-Faraj', numero: 7, posicion: 'Mediocampista' },
    { nombre: 'Abdullah Otayf', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Ali Al-Bulaihi', numero: 3, posicion: 'Defensa' },
    { nombre: 'Yasser Al-Shahrani', numero: 12, posicion: 'Defensa' }
  ],
  HON: [
    { nombre: 'Luis López', numero: 1, posicion: 'Portero' },
    { nombre: 'Alberth Elis', numero: 11, posicion: 'Delantero' },
    { nombre: 'Anthony Lozano', numero: 9, posicion: 'Delantero' },
    { nombre: 'Bryan Acosta', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Maynor Figueroa', numero: 2, posicion: 'Defensa' },
    { nombre: 'Denil Maldonado', numero: 4, posicion: 'Defensa' }
  ],
  BRA: [
    { nombre: 'Alisson', numero: 1, posicion: 'Portero' },
    { nombre: 'Neymar', numero: 10, posicion: 'Delantero' },
    { nombre: 'Vinícius Júnior', numero: 20, posicion: 'Delantero' },
    { nombre: 'Casemiro', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Marquinhos', numero: 3, posicion: 'Defensa' },
    { nombre: 'Philippe Coutinho', numero: 11, posicion: 'Mediocampista' }
  ],
  ENG: [
    { nombre: 'Jordan Pickford', numero: 1, posicion: 'Portero' },
    { nombre: 'Harry Kane', numero: 9, posicion: 'Delantero' },
    { nombre: 'Phil Foden', numero: 7, posicion: 'Mediocampista' },
    { nombre: 'Jude Bellingham', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Kyle Walker', numero: 2, posicion: 'Defensa' },
    { nombre: 'Bukayo Saka', numero: 17, posicion: 'Delantero' }
  ],
  EGY: [
    { nombre: 'Mohamed El-Shenawy', numero: 1, posicion: 'Portero' },
    { nombre: 'Mohamed Salah', numero: 10, posicion: 'Delantero' },
    { nombre: 'Mohamed Elneny', numero: 18, posicion: 'Mediocampista' },
    { nombre: 'Trezeguet', numero: 22, posicion: 'Delantero' },
    { nombre: 'Ahmed Hegazi', numero: 5, posicion: 'Defensa' },
    { nombre: 'Omar Marmoush', numero: 17, posicion: 'Delantero' }
  ],
  PAN: [
    { nombre: 'Orlando Mosquera', numero: 1, posicion: 'Portero' },
    { nombre: 'Luis Díaz', numero: 7, posicion: 'Delantero' },
    { nombre: 'Aníbal Godoy', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'César Blackman', numero: 2, posicion: 'Defensa' },
    { nombre: 'Adalberto Carrasquilla', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Rolando Blackburn', numero: 9, posicion: 'Delantero' }
  ],
  BEL: [
    { nombre: 'Thibaut Courtois', numero: 1, posicion: 'Portero' },
    { nombre: 'Kevin De Bruyne', numero: 17, posicion: 'Mediocampista' },
    { nombre: 'Romelu Lukaku', numero: 9, posicion: 'Delantero' },
    { nombre: 'Axel Witsel', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Toby Alderweireld', numero: 4, posicion: 'Defensa' },
    { nombre: 'Yannick Carrasco', numero: 11, posicion: 'Delantero' }
  ],
  POR: [
    { nombre: 'Rui Patrício', numero: 1, posicion: 'Portero' },
    { nombre: 'Cristiano Ronaldo', numero: 7, posicion: 'Delantero' },
    { nombre: 'Bruno Fernandes', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Bernardo Silva', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'João Cancelo', numero: 2, posicion: 'Defensa' },
    { nombre: 'Rúben Dias', numero: 3, posicion: 'Defensa' }
  ],
  IRN: [
    { nombre: 'Alireza Beiranvand', numero: 1, posicion: 'Portero' },
    { nombre: 'Sardar Azmoun', numero: 9, posicion: 'Delantero' },
    { nombre: 'Mehdi Taremi', numero: 20, posicion: 'Delantero' },
    { nombre: 'Alireza Jahanbakhsh', numero: 11, posicion: 'Mediocampista' },
    { nombre: 'Ehsan Hajsafi', numero: 7, posicion: 'Mediocampista' },
    { nombre: 'Morteza Pouraliganji', numero: 4, posicion: 'Defensa' }
  ],
  CRC: [
    { nombre: 'Keylor Navas', numero: 1, posicion: 'Portero' },
    { nombre: 'Joel Campbell', numero: 18, posicion: 'Delantero' },
    { nombre: 'Celso Borges', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Kendall Waston', numero: 17, posicion: 'Defensa' },
    { nombre: 'Francisco Calvo', numero: 4, posicion: 'Defensa' },
    { nombre: 'Yeltsin Tejeda', numero: 14, posicion: 'Mediocampista' }
  ],
  ESP: [
    { nombre: 'David de Gea', numero: 1, posicion: 'Portero' },
    { nombre: 'Sergio Busquets', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Pedri', numero: 16, posicion: 'Mediocampista' },
    { nombre: 'Rodri', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Álvaro Morata', numero: 9, posicion: 'Delantero' },
    { nombre: 'Jordi Alba', numero: 18, posicion: 'Defensa' }
  ],
  NED: [
    { nombre: 'Jasper Cillessen', numero: 1, posicion: 'Portero' },
    { nombre: 'Virgil van Dijk', numero: 4, posicion: 'Defensa' },
    { nombre: 'Frenkie de Jong', numero: 21, posicion: 'Mediocampista' },
    { nombre: 'Memphis Depay', numero: 10, posicion: 'Delantero' },
    { nombre: 'Cody Gakpo', numero: 17, posicion: 'Delantero' },
    { nombre: 'Matthijs de Ligt', numero: 3, posicion: 'Defensa' }
  ],
  SEN: [
    { nombre: 'Edouard Mendy', numero: 1, posicion: 'Portero' },
    { nombre: 'Sadio Mané', numero: 10, posicion: 'Delantero' },
    { nombre: 'Kalidou Koulibaly', numero: 3, posicion: 'Defensa' },
    { nombre: 'Idrissa Gueye', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Ismaïla Sarr', numero: 7, posicion: 'Delantero' },
    { nombre: 'Abdou Diallo', numero: 4, posicion: 'Defensa' }
  ],
  PER: [
    { nombre: 'Pedro Gallese', numero: 1, posicion: 'Portero' },
    { nombre: 'Gianluca Lapadula', numero: 9, posicion: 'Delantero' },
    { nombre: 'André Carrillo', numero: 7, posicion: 'Delantero' },
    { nombre: 'Renato Tapia', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Christian Cueva', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Luis Advíncula', numero: 2, posicion: 'Defensa' }
  ],
  ITA: [
    { nombre: 'Gianluigi Donnarumma', numero: 1, posicion: 'Portero' },
    { nombre: 'Lorenzo Insigne', numero: 10, posicion: 'Delantero' },
    { nombre: 'Nicolo Barella', numero: 18, posicion: 'Mediocampista' },
    { nombre: 'Marco Verratti', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Leonardo Bonucci', numero: 19, posicion: 'Defensa' },
    { nombre: 'Giorgio Chiellini', numero: 3, posicion: 'Defensa' }
  ],
  GER: [
    { nombre: 'Manuel Neuer', numero: 1, posicion: 'Portero' },
    { nombre: 'Joshua Kimmich', numero: 6, posicion: 'Defensa' },
    { nombre: 'Toni Kroos', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Harry Kane', numero: 9, posicion: 'Delantero' },
    { nombre: 'Thomas Müller', numero: 25, posicion: 'Delantero' },
    { nombre: 'Ilkay Gündogan', numero: 21, posicion: 'Mediocampista' }
  ],
  TUN: [
    { nombre: 'Aymen Mathlouthi', numero: 1, posicion: 'Portero' },
    { nombre: 'Wahbi Khazri', numero: 10, posicion: 'Delantero' },
    { nombre: 'Youssef Msakni', numero: 9, posicion: 'Delantero' },
    { nombre: 'Ellyes Skhiri', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Mohamed Dräger', numero: 2, posicion: 'Defensa' },
    { nombre: 'Ali Maâloul', numero: 3, posicion: 'Defensa' }
  ],
  CHI: [
    { nombre: 'Claudio Bravo', numero: 1, posicion: 'Portero' },
    { nombre: 'Alexis Sánchez', numero: 7, posicion: 'Delantero' },
    { nombre: 'Arturo Vidal', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Charles Aránguiz', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Gary Medel', numero: 17, posicion: 'Defensa' },
    { nombre: 'Eduardo Vargas', numero: 11, posicion: 'Delantero' }
  ],
  CRO: [
    { nombre: 'Dominik Livaković', numero: 1, posicion: 'Portero' },
    { nombre: 'Luka Modrić', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Ivan Perišić', numero: 4, posicion: 'Delantero' },
    { nombre: 'Marcelo Brozović', numero: 11, posicion: 'Mediocampista' },
    { nombre: 'Josip Juranović', numero: 2, posicion: 'Defensa' },
    { nombre: 'Dejan Lovren', numero: 6, posicion: 'Defensa' }
  ],
  DEN: [
    { nombre: 'Kasper Schmeichel', numero: 1, posicion: 'Portero' },
    { nombre: 'Christian Eriksen', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Pierre-Emile Højbjerg', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Mikkel Damsgaard', numero: 11, posicion: 'Delantero' },
    { nombre: 'Joakim Mæhle', numero: 3, posicion: 'Defensa' },
    { nombre: 'Andreas Christensen', numero: 4, posicion: 'Defensa' }
  ],
  ALG: [
    { nombre: 'Raïs M’Bolhi', numero: 1, posicion: 'Portero' },
    { nombre: 'Riyad Mahrez', numero: 7, posicion: 'Delantero' },
    { nombre: 'Islam Slimani', numero: 9, posicion: 'Delantero' },
    { nombre: 'Youcef Atal', numero: 2, posicion: 'Defensa' },
    { nombre: 'Ismaël Bennacer', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Sofiane Feghouli', numero: 10, posicion: 'Mediocampista' }
  ],
  VEN: [
    { nombre: 'Wuilker Faríñez', numero: 1, posicion: 'Portero' },
    { nombre: 'Salomón Rondón', numero: 9, posicion: 'Delantero' },
    { nombre: 'Yangel Herrera', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Tomás Rincón', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Darwin Machís', numero: 11, posicion: 'Delantero' },
    { nombre: 'Junior Moreno', numero: 6, posicion: 'Mediocampista' }
  ],
  SUI: [
    { nombre: 'Yann Sommer', numero: 1, posicion: 'Portero' },
    { nombre: 'Granit Xhaka', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Xherdan Shaqiri', numero: 10, posicion: 'Delantero' },
    { nombre: 'Manuel Akanji', numero: 3, posicion: 'Defensa' },
    { nombre: 'Breel Embolo', numero: 9, posicion: 'Delantero' },
    { nombre: 'Haris Seferović', numero: 14, posicion: 'Delantero' }
  ],
  AUT: [
    { nombre: 'Daniel Bachmann', numero: 1, posicion: 'Portero' },
    { nombre: 'David Alaba', numero: 19, posicion: 'Defensa' },
    { nombre: 'Marko Arnautović', numero: 9, posicion: 'Delantero' },
    { nombre: 'Marcel Sabitzer', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Christoph Baumgartner', numero: 7, posicion: 'Mediocampista' },
    { nombre: 'Stefan Lainer', numero: 2, posicion: 'Defensa' }
  ],
  NGA: [
    { nombre: 'Francis Uzoho', numero: 1, posicion: 'Portero' },
    { nombre: 'Victor Osimhen', numero: 9, posicion: 'Delantero' },
    { nombre: 'Wilfred Ndidi', numero: 4, posicion: 'Mediocampista' },
    { nombre: 'Alex Iwobi', numero: 10, posicion: 'Delantero' },
    { nombre: 'Kelechi Iheanacho', numero: 14, posicion: 'Delantero' },
    { nombre: 'William Troost-Ekong', numero: 3, posicion: 'Defensa' }
  ],
  PAR: [
    { nombre: 'Roberto Fernández', numero: 1, posicion: 'Portero' },
    { nombre: 'Miguel Almirón', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Ángel Romero', numero: 11, posicion: 'Delantero' },
    { nombre: 'Gustavo Gómez', numero: 3, posicion: 'Defensa' },
    { nombre: 'Antonio Sanabria', numero: 9, posicion: 'Delantero' },
    { nombre: 'Richard Sánchez', numero: 6, posicion: 'Mediocampista' }
  ],
  POL: [
    { nombre: 'Wojciech Szczęsny', numero: 1, posicion: 'Portero' },
    { nombre: 'Robert Lewandowski', numero: 9, posicion: 'Delantero' },
    { nombre: 'Piotr Zieliński', numero: 20, posicion: 'Mediocampista' },
    { nombre: 'Kamil Glik', numero: 15, posicion: 'Defensa' },
    { nombre: 'Jakub Błaszczykowski', numero: 16, posicion: 'Mediocampista' },
    { nombre: 'Arkadiusz Milik', numero: 7, posicion: 'Delantero' }
  ],
  SWE: [
    { nombre: 'Robin Olsen', numero: 1, posicion: 'Portero' },
    { nombre: 'Alexander Isak', numero: 10, posicion: 'Delantero' },
    { nombre: 'Emil Forsberg', numero: 11, posicion: 'Mediocampista' },
    { nombre: 'Victor Lindelöf', numero: 4, posicion: 'Defensa' },
    { nombre: 'Dejan Kulusevski', numero: 7, posicion: 'Delantero' },
    { nombre: 'Ludwig Augustinsson', numero: 23, posicion: 'Defensa' }
  ],
  CMR: [
    { nombre: 'Andre Onana', numero: 1, posicion: 'Portero' },
    { nombre: 'Eric Maxim Choupo-Moting', numero: 17, posicion: 'Delantero' },
    { nombre: 'Vincent Aboubakar', numero: 9, posicion: 'Delantero' },
    { nombre: 'Nicolas Nkoulou', numero: 13, posicion: 'Defensa' },
    { nombre: 'Andre-Frank Zambo Anguissa', numero: 6, posicion: 'Mediocampista' },
    { nombre: 'Clinton N’Jie', numero: 11, posicion: 'Delantero' }
  ],
  QAT: [
    { nombre: 'Saad Al Sheeb', numero: 1, posicion: 'Portero' },
    { nombre: 'Almoez Ali', numero: 9, posicion: 'Delantero' },
    { nombre: 'Akram Afif', numero: 7, posicion: 'Delantero' },
    { nombre: 'Hassan Al-Haydos', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Boualem Khoukhi', numero: 4, posicion: 'Defensa' },
    { nombre: 'Pedro Miguel', numero: 11, posicion: 'Delantero' }
  ],
  WAL: [
    { nombre: 'Wayne Hennessey', numero: 1, posicion: 'Portero' },
    { nombre: 'Gareth Bale', numero: 11, posicion: 'Delantero' },
    { nombre: 'Aaron Ramsey', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Daniel James', numero: 21, posicion: 'Delantero' },
    { nombre: 'Ben Davies', numero: 3, posicion: 'Defensa' },
    { nombre: 'Joe Allen', numero: 4, posicion: 'Mediocampista' }
  ],
  TUR: [
    { nombre: 'Mert Günok', numero: 1, posicion: 'Portero' },
    { nombre: 'Hakan Çalhanoğlu', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Burak Yılmaz', numero: 9, posicion: 'Delantero' },
    { nombre: 'Çağlar Söyüncü', numero: 4, posicion: 'Defensa' },
    { nombre: 'Yusuf Yazıcı', numero: 7, posicion: 'Mediocampista' },
    { nombre: 'Ozan Tufan', numero: 8, posicion: 'Mediocampista' }
  ],
  GHA: [
    { nombre: 'Andre Ayew', numero: 10, posicion: 'Delantero' },
    { nombre: 'Thomas Partey', numero: 5, posicion: 'Mediocampista' },
    { nombre: 'Jordan Ayew', numero: 9, posicion: 'Delantero' },
    { nombre: 'Denis Odoi', numero: 3, posicion: 'Defensa' },
    { nombre: 'Mohammed Kudus', numero: 8, posicion: 'Mediocampista' },
    { nombre: 'Baba Rahman', numero: 2, posicion: 'Defensa' }
  ],
  NZL: [
    { nombre: 'Stefan Marinovic', numero: 1, posicion: 'Portero' },
    { nombre: 'Chris Wood', numero: 9, posicion: 'Delantero' },
    { nombre: 'Sarpreet Singh', numero: 10, posicion: 'Mediocampista' },
    { nombre: 'Winston Reid', numero: 5, posicion: 'Defensa' },
    { nombre: 'Kosta Barbarouses', numero: 11, posicion: 'Delantero' },
    { nombre: 'Liberato Cacace', numero: 3, posicion: 'Defensa' }
  ]
}

const toggleEquipo = (id) => {
  selectedEquipoId.value = selectedEquipoId.value === id ? null : id
}

const getPlayers = (equipo) => {
  return playersByCode[equipo.codigo] || equipo.jugadores || []
}

onMounted(async () => {
  try {
    const response = await apiService.getEquipos()
    console.log('API Response:', response)
    const data = response?.data ?? response
    console.log('Extracted data:', data)
    equipos.value = Array.isArray(data) ? data : (Array.isArray(response) ? response : [])
    console.log('Equipos loaded:', equipos.value)
  } catch (err) {
    console.error('Error al cargar equipos:', err)
    error.value = 'Error al cargar equipos desde el servidor'
  }
})
</script>
