<script setup>
import { computed, ref, watch } from 'vue'

const teams = ref(['Atlético Norte', 'Fúria Azul', 'Leões da Serra', 'Vento Sul'])
const newTeam = ref('')
const scores = ref({})

const addTeam = () => {
  const trimmed = newTeam.value.trim()
  if (!trimmed) return
  if (teams.value.includes(trimmed)) {
    newTeam.value = ''
    return
  }
  teams.value.push(trimmed)
  newTeam.value = ''
}

const removeTeam = (index) => {
  teams.value.splice(index, 1)
}

const matches = computed(() => {
  const list = []
  for (let i = 0; i < teams.value.length; i += 1) {
    for (let j = i + 1; j < teams.value.length; j += 1) {
      const home = teams.value[i]
      const away = teams.value[j]
      list.push({
        id: `${home}__${away}`,
        home,
        away,
      })
    }
  }
  return list
})

watch(
  matches,
  (nextMatches) => {
    const allowed = new Set(nextMatches.map((match) => match.id))
    Object.keys(scores.value).forEach((key) => {
      if (!allowed.has(key)) {
        delete scores.value[key]
      }
    })
  },
  { deep: true }
)

const normalizeScore = (value) => {
  if (value === '' || value === null || value === undefined) return null
  const parsed = Number(value)
  if (Number.isNaN(parsed)) return null
  return Math.max(0, parsed)
}

const updateScore = (matchId, side, value) => {
  const normalized = normalizeScore(value)
  scores.value[matchId] = {
    ...scores.value[matchId],
    [side]: normalized,
  }
}

const standings = computed(() => {
  const pointsMap = new Map()
  teams.value.forEach((team) => pointsMap.set(team, 0))

  matches.value.forEach((match) => {
    const result = scores.value[match.id]
    if (!result) return
    const homeScore = result.home
    const awayScore = result.away
    if (homeScore === null || awayScore === null || homeScore === undefined || awayScore === undefined) return

    if (homeScore > awayScore) {
      pointsMap.set(match.home, pointsMap.get(match.home) + 3)
    } else if (homeScore < awayScore) {
      pointsMap.set(match.away, pointsMap.get(match.away) + 3)
    } else {
      pointsMap.set(match.home, pointsMap.get(match.home) + 1)
      pointsMap.set(match.away, pointsMap.get(match.away) + 1)
    }
  })

  return [...pointsMap.entries()]
    .map(([team, points]) => ({ team, points }))
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points
      return a.team.localeCompare(b.team)
    })
})
</script>

<template>
  <section class="table-page">
    <div class="table-grid">
      <div class="table-card">
        <h2>Tabela de classificação</h2>
        <form class="team-form" @submit.prevent="addTeam">
          <input v-model="newTeam" type="text" placeholder="Adicionar novo time" />
          <button type="submit">Adicionar</button>
        </form>
        <ul class="standings-list">
          <li v-for="(standing, index) in standings" :key="standing.team">
            <div class="team-info">
              <span class="team-rank">{{ index + 1 }}º</span>
              <span class="team-name">{{ standing.team }}</span>
            </div>
            <div class="team-meta">
              <span class="team-points">{{ standing.points }} pts</span>
              <button type="button" @click="removeTeam(teams.indexOf(standing.team))">Excluir</button>
            </div>
          </li>
        </ul>
        <p v-if="!teams.length" class="empty-state">Nenhum time cadastrado ainda.</p>
      </div>

      <div class="table-card">
        <h2>Confrontos (ida)</h2>
        <div v-if="!matches.length" class="empty-state">Adicione ao menos dois times.</div>
        <ul v-else class="match-list">
          <li v-for="match in matches" :key="match.id">
            <span class="match-team">{{ match.home }}</span>
            <input
              type="number"
              min="0"
              class="score-input"
              :value="scores[match.id]?.home ?? ''"
              @input="updateScore(match.id, 'home', $event.target.value)"
            />
            <span class="match-separator">x</span>
            <input
              type="number"
              min="0"
              class="score-input"
              :value="scores[match.id]?.away ?? ''"
              @input="updateScore(match.id, 'away', $event.target.value)"
            />
            <span class="match-team">{{ match.away }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.table-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 1.5rem 0;
}

.table-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  width: min(1100px, 100%);
}

.table-card {
  background: #d8d8d8;
  padding: 2.5rem;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.table-card h2 {
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: 1.5rem;
}

.team-form {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.team-form input {
  flex: 1;
  padding: 0.6rem 0.8rem;
  border: 1px solid #b5b5b5;
  border-radius: 4px;
}

.team-form button {
  background: #1f78c8;
  color: #fff;
  border: none;
  padding: 0.6rem 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.75rem;
}

.standings-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.standings-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f3f3f3;
  padding: 0.65rem 0.9rem;
  border-radius: 4px;
  gap: 0.75rem;
}

.team-info {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.team-rank {
  font-weight: 700;
  color: #1f78c8;
}

.team-meta {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.team-points {
  font-weight: 700;
  color: #2b2b2b;
}

.standings-list button {
  background: #c84b3a;
  color: #fff;
  border: none;
  padding: 0.35rem 0.8rem;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.match-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.match-list li {
  display: grid;
  grid-template-columns: 1fr auto auto auto 1fr;
  align-items: center;
  gap: 0.5rem;
  background: #f3f3f3;
  padding: 0.75rem 0.9rem;
  border-radius: 4px;
}

.match-team {
  font-weight: 600;
  text-align: center;
}

.score-input {
  width: 60px;
  padding: 0.35rem 0.4rem;
  border-radius: 4px;
  border: 1px solid #b5b5b5;
  text-align: center;
}

.match-separator {
  font-weight: 700;
  color: #2b2b2b;
}

.empty-state {
  text-align: center;
  margin-top: 1.5rem;
  color: #5d5d5d;
}

@media (max-width: 720px) {
  .table-card {
    padding: 1.75rem;
  }

  .match-list li {
    grid-template-columns: 1fr auto auto auto 1fr;
  }
}
</style>
