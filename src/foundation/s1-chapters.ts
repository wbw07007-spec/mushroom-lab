import { s1CentreSection, s1SpreadSection, s1StemSection } from './s1-data-numerical.ts'
import { s1BoxPlotSection, s1CumulativeFrequencySection, s1HistogramSection } from './s1-data-graphs.ts'
import { s1ClassBoundarySection, s1DataTypesSection } from './s1-data-classification.ts'
import { s1ChoosingDisplaysSection } from './s1-data-displays.ts'
import { s1CumulativeConstructionSection, s1HistogramEstimatesSection } from './s1-data-estimation.ts'
import { s1GroupedCentreSection, s1GroupedVariationSection } from './s1-data-grouped.ts'
import { s1CumulativePlottingSection } from './s1-data-plotting.ts'
import { s1Chapter4 } from './s1-chapter-4.ts'
import { s1ProbabilityConditionalSection, s1ProbabilityTreeSection } from './s1-probability-conditional.ts'
import { s1ReverseConditionalSection } from './s1-probability-reverse.ts'
import { s1Chapter5OpeningSections } from './s1-chapter-5-opening.ts'
import { s1Chapter5LaterSections } from './s1-chapter-5-later.ts'
import { s1Chapter6 } from './s1-chapter-6.ts'
import { s1BinomialSections } from './s1-chapter-7-binomial.ts'
import { s1GeometricSections } from './s1-chapter-7-geometric.ts'
import type { FoundationChapter } from './types'

export const s1Chapters: readonly FoundationChapter[] = [
  {
    number: 1,
    title: ['Representation of data', '数据的表示'],
    sections: [
      s1DataTypesSection, s1StemSection, s1ClassBoundarySection, s1HistogramSection,
      s1HistogramEstimatesSection, s1CumulativeConstructionSection, s1CumulativePlottingSection,
      s1CumulativeFrequencySection, s1ChoosingDisplaysSection,
    ],
  },
  {
    number: 2,
    title: ['Measures of central tendency', '集中趋势的度量'],
    sections: [s1CentreSection, s1GroupedCentreSection],
  },
  {
    number: 3,
    title: ['Measures of variation', '离散程度的度量'],
    sections: [s1SpreadSection, s1BoxPlotSection, s1GroupedVariationSection],
  },
  {
    ...s1Chapter4,
    sections: [...s1Chapter4.sections, s1ProbabilityConditionalSection, s1ProbabilityTreeSection, s1ReverseConditionalSection],
  },
  {
    number: 5,
    title: ['Permutations and combinations', '排列与组合'],
    sections: [...s1Chapter5OpeningSections, ...s1Chapter5LaterSections],
  },
  s1Chapter6,
  {
    number: 7,
    title: ['The binomial and geometric distributions', '二项分布与几何分布'],
    sections: [...s1BinomialSections, ...s1GeometricSections],
  },
]
