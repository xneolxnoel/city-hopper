/* The story, in one place. Popo (婆婆) is Cantonese for your mother's mother. Ming is her grandchild; the text never says "he" or "she" for Ming.
   Each city has a reason to go and four cards, in the order the builder places them: three above ground, then one in the station. */
export interface Page { art: string; head: string; text: string; zh?: string; note?: string; }

export const INTRO: Page[] = [
  { art: 'home', zh: '婆婆的明信片', head: "Popo's old backpack", text: 'Ming’s grandmother, Popo, once travelled the world. One rainy day in Hong Kong, she hands Ming her old yellow hat and backpack.' },
  { art: 'cards', head: 'Four cards in every city', text: '“I wrote four postcards in each city, but I was too shy to post them. I hid three out in the open, and one down by the trains.”' },
  { art: 'leave', head: 'Go and see', text: '“My knees are done with stairs. Yours are not. Find my cards, Ming, and bring their stories home.”' },
];
export const ENDING: Page[] = [
  { art: 'table', head: 'Every card is home', text: 'Ming lays them all out on the kitchen table. Popo reads each one aloud, and laughs until she cries at the terrible shoes.' },
  { art: 'blank', zh: '婆婆的明信片', head: 'Your turn', text: 'Then she takes one last card from the drawer. It is blank. “This one is yours,” says Popo. “Where will you go?”' },
];
export const CITY_STORY: Record<string, { why: string; cards: string[] }> = {
  'hong-kong': { why: 'Popo’s trip began at her own front door in Mong Kok. So does Ming’s.', cards: [
    'The whole street came down to wave me off. I have one bag, and advice from eleven aunties.',
    'I watched the lights shrink from the ferry. I nearly asked the captain to turn back.',
    'From up here, home fits in one hand. I looked until I was sure I would remember it.',
    'The doors were closing. I stepped through before I could lose my nerve.'] },
  tokyo: { why: 'Popo learned to cook here, from her friend Keiko. She never wrote to say thank you.', cards: [
    'I was lost under the big red lantern. Keiko gave me dumplings before she asked my name.',
    'Everyone here crosses at once, and nobody bumps. Keiko says good soup is the same.',
    'I burned the rice again. Keiko laughed so hard that we had to go up the tower for air.',
    'Keiko, I will make your soup every New Year. I should have told you so on the platform.'] },
  'new-york': { why: 'Popo’s first big job was here. So was her loneliest winter.', cards: [
    'My room is so small that the kettle heats all of it. I have decided to call that cosy.',
    'A million lights, and I know nobody under them. So I said hello to the pretzel man.',
    'I got the job! I went to the top and shouted it in Cantonese. Somebody shouted back.',
    'The pretzel man saves me a seat on the train now. That is how a city becomes yours.'] },
  london: { why: 'Popo missed her boat here by ten minutes. She stayed for a year.', cards: [
    'My landlady says the next boat is on Tuesday. That was eleven Tuesdays ago.',
    'Big Ben says I am late. For once, I cannot think what for.',
    'The bridge opened just as I ran for it. I have never been so glad to wait.',
    'I fell asleep on the train and missed my stop. Sometimes the long way round is the rest you needed.'] },
  beijing: { why: 'Popo came to look for the house where her own grandmother was born.', cards: [
    'Every grey door looks like the one in her stories. I knocked on nine, and drank nine cups of tea.',
    'Grandmother once saw a cat on this roof. Today I saw one too. I think it is family.',
    'My legs gave up twice. But she walked further than this to leave home, so I kept climbing.',
    'I found her door! It is a noodle shop now. They would not let me pay.'] },
  paris: { why: 'Popo promised to meet someone under the Eiffel Tower. She never told Ming who.', cards: [
    'He has kind eyes and terrible shoes. We shared one umbrella up all those steps, and got wet anyway.',
    'He said six o’clock, under the tower. I have walked by the river all day, pretending to be calm.',
    'He was two hours late, with flowers and those same shoes. Ming, that was your grandfather.',
    'On the train he asked where I would like to go next. Home, I said. Come with me.'] },
};
