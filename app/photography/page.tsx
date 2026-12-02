'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getAssetPath } from '@/utils/assetPath'

const images = [
  { id: 1, src: '/36496796_1917532515211119_4492353268390821888_n-28b39790-363b-405c-a66d-576faaa87cee.png', alt: 'Street view with historic tower' },
  { id: 2, src: '/49210703_2038950786402624_7854437978184089600_n-2243cb6e-7cef-4fe1-b73a-168fc3ebbf54.png', alt: 'Golden Gate Bridge' },
  { id: 3, src: '/492970411_3736899836607702_4575065765304841364_n-6f49f11b-672e-46ca-aaf4-771ecaa04553.png', alt: 'Children at event' },
  { id: 4, src: '/50082612_2043431262621243_64074705828577280_n-6bc1fc85-b253-4b73-8d83-9c04dbd7bd13.png', alt: 'Urban street scene' },
  { id: 5, src: '/494107304_3736615139969505_5638542819027576242_n-6d42293a-a1bc-48f1-b8ff-5d3b638a6f76.png', alt: 'Cherry blossoms' },
  { id: 6, src: '/495641185_3752237898407229_8805968404399799061_n-34ede2a1-c4ed-4188-9138-993a8a30f3f9.png', alt: 'Traditional Japanese ceremony' },
  { id: 7, src: '/48369079_2030708753893494_2252396723945078784_n-bb8b7e00-e450-4d82-bb76-286081c65a84.png', alt: 'Subway station' },
  { id: 8, src: '/493320674_3736542133310139_6417207234942249777_n-524f12cc-0e5f-41a5-8e97-2b40a507cde9.png', alt: 'Cherry blossoms against sky' },
  { id: 9, src: '/498660216_3756494147981604_2414467669655725046_n-263c9412-ca7e-4077-9ed7-3b86c22c9137.png', alt: 'Ferris wheel' },
  { id: 11, src: '/494147849_3736289833335369_8501977206967955575_n-f2500b4b-0a05-4370-96e1-4284594b324e.png', alt: 'Golden temple' },
  { id: 12, src: '/493140590_3735757440055275_169724924240303190_n-a1c5f7a2-33f8-48a6-a7cf-54a422db52b2.png', alt: 'Japanese macaque' },
  { id: 13, src: '/499426382_3756280441336308_1592675815489106497_n-70a3c9d3-1acc-4d95-a575-c642cf4ef344.png', alt: 'Architectural dome' },
  { id: 10, src: '/495991419_3752237925073893_4865279785435158375_n-d31d448c-6443-4578-a3bb-473bc0e6decf.png', alt: 'Cityscape with Mount Fuji' },
]

// Intrinsic pixel sizes [width, height]. Used to reserve the right space for
// each photo, so the masonry columns don't shift while images lazy-load.
const sizes: Record<number, [number, number]> = {
  1: [1511, 2015], 2: [1440, 891], 3: [1509, 2048], 4: [1613, 2015],
  5: [2048, 1358], 6: [1365, 2048], 7: [1155, 2048], 8: [2048, 1358],
  9: [1440, 893], 10: [2048, 1365], 11: [2048, 1358], 12: [2048, 1365],
  13: [1528, 2015],
}

export default function Photography() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <main className="min-h-screen bg-canvas text-[#ECECEC] pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-14">
        {/* Clean Header */}
        <section className="border-b border-white/10 pb-10 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
            Visual Archive
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-white"
          >
            Photography
          </motion.h1>
        </section>

        {/* Masonry: 2 columns on phones, 3 on tablets, 4 on desktop. Each photo
            keeps its own aspect ratio and the columns balance themselves. */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4">
          {images.map((img, index) => {
            const [w, h] = sizes[img.id]
            return (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 8) * 0.04 }}
                className="relative mb-3 sm:mb-4 break-inside-avoid overflow-hidden bg-surface cursor-pointer group"
                style={{ aspectRatio: `${w} / ${h}` }}
                onClick={() => setSelectedImage(img.id)}
              >
                <img
                  src={getAssetPath(img.src)}
                  alt={img.alt}
                  width={w}
                  height={h}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-10 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative z-10 w-[85vw] h-[82vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex-1 relative overflow-hidden">
                <img
                  src={getAssetPath(images.find((img) => img.id === selectedImage)?.src || '')}
                  alt={images.find((img) => img.id === selectedImage)?.alt || ''}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="w-full pt-4 flex items-center justify-between text-xs text-gray-400">
                <span>
                  {images.find((img) => img.id === selectedImage)?.alt}
                </span>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-white hover:text-accent transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
