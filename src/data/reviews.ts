export interface ReviewHighlight {
  id: string;
  number: string;
  theme: string;
  quote: string;
  source: string;
}

export const NEXTDOOR_REVIEWS: ReviewHighlight[] = [
  {
    id: 'review-1',
    number: '01',
    theme: 'Recommended Locally',
    quote: '“Fantastic service, would definitely recommend.”',
    source: 'Nextdoor review theme — Hessle & Hull area',
  },
  {
    id: 'review-2',
    number: '02',
    theme: 'Honest Service & Fair Billing',
    quote: '“Just very good and honest service.”',
    source: 'Nextdoor review theme — including feedback where the final invoice came in lower than quoted',
  },
  {
    id: 'review-3',
    number: '03',
    theme: 'Polite, Helpful & Efficient',
    quote: '“Mike was extremely polite, helpful and efficient.”',
    source: 'Nextdoor review theme — Kirk Ella & surrounding East Yorkshire',
  },
];
