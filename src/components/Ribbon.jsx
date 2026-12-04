import { motion, useReducedMotion } from 'motion/react'

const PHRASE = 'Kene John — Webapps — Laravel — React — .NET — '

export default function Ribbon() {
  const reduce = useReducedMotion()
  const copies = (
    <>
      <span>{PHRASE}</span>
      <span>{PHRASE}</span>
    </>
  )

  return (
    <div className="ribbon" aria-hidden="true">
      {reduce ? (
        <div className="ribbon__track">{copies}</div>
      ) : (
        <motion.div
          className="ribbon__track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          {copies}
        </motion.div>
      )}
    </div>
  )
}
