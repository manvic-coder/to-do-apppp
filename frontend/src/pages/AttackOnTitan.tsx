import Navbar from '@/components/attack-on-titan/Navbar'
import Hero from '@/components/attack-on-titan/Hero'
import TitanSize from '@/components/attack-on-titan/TitanSize'

export default function AttackOnTitan() {
  return (
    <div style={{ background: '#06060a', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <TitanSize />
    </div>
  )
}
