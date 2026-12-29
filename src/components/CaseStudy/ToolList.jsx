import Figma from '../../assets/tools/figma.svg?react'
import Illustrator from '../../assets/tools/illustrator.svg?react'
import JavaScript from '../../assets/tools/js.svg?react'
import Photoshop from '../../assets/tools/photoshop.svg?react'
import React from '../../assets/tools/react.svg?react'
import Xd from '../../assets/tools/xd.svg?react'
import styles from './ToolList.module.css'

const ICONS = {
  Figma,
  'Adobe Illustrator': Illustrator,
  'Adobe Photoshop': Photoshop,
  'Adobe XD': Xd,
  JavaScript,
  React,
}

/** The tools used, each with its icon if it has one. */
export function ToolList({ tools }) {
  return (
    <ul className={styles.tools} aria-label="Tools">
      {tools.map((tool) => {
        const Icon = ICONS[tool]
        return (
          <li key={tool}>
            {Icon && <Icon className={styles.icon} aria-hidden="true" />}
            {tool}
          </li>
        )
      })}
    </ul>
  )
}
