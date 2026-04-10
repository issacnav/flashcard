export type FlashCard = {
  id: string
  front: string
  back: string
  hint?: string
}

export type DeckMeta = {
  title: string
  studiersToday: number
  cardCount: number
}

export const sampleDeckMeta: DeckMeta = {
  title: 'Physio — Lower limb essentials',
  studiersToday: 19,
  cardCount: 0,
}

/** Starter cards; replace or import your full deck JSON later. */
export const physioCards: FlashCard[] = [
  {
    id: '1',
    front: 'Primary action of the quadriceps at the knee',
    back: 'Knee extension (all four heads); rectus femoris also flexes the hip.',
    hint: 'Think open-chain kicking motion.',
  },
  {
    id: '2',
    front: 'ACL resists which displacement of the tibia?',
    back: 'Anterior translation relative to the femur (and rotational instability).',
    hint: 'Common non-contact pivot injury.',
  },
  {
    id: '3',
    front: 'Patellar tendon connects which two landmarks?',
    back: 'Inferior pole of patella → tibial tuberosity.',
    hint: 'Jumpers knee site.',
  },
  {
    id: '4',
    front: 'Normal end-feel for knee extension',
    back: 'Capsular — firm/leathery (tissue stretch).',
    hint: 'Not bony block unless OA.',
  },
  {
    id: '5',
    front: 'Dermatomal reference for L4',
    back: 'Medial leg and medial malleolus region.',
    hint: 'Patellar reflex arc.',
  },
  {
    id: '6',
    front: 'Unhappy triad of the knee',
    back: 'ACL + medial meniscus + MCL (classic association).',
    hint: 'Valgus + external rotation force.',
  },
]

sampleDeckMeta.cardCount = physioCards.length
