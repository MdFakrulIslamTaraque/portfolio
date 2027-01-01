// Blog posts. The FIRST post opens by default. Add one {id, title, topic, sketch, body} per post; body is Markdown.
// A line with only {{query-cost}} shows the query cost game; {{ai-steps}} shows the four drawings from ai.js.
export const posts = [
  {
    id: 'query-cost',
    title: 'Why did that query cost so much?',
    topic: 'Cost',
    sketch: 'scan',
    body: `On-demand BigQuery bills for the data a query reads, not for the rows it gives back.

This example table holds 30 days of data in 10 columns, and each square is 1 GiB. Red squares are read, and billed. Try to shrink the red.

{{query-cost}}

## What to take from it

- Filtering by date saves nothing here until the table is partitioned by that date.
- \`SELECT *\` reads every column, so name the ones you need.
- The two savings multiply: 7 of 30 days and 2 of 10 columns is 14 GiB instead of 300.`,
  },
  {
    id: 'forgotten-job',
    title: 'I forgot to turn off a 15-minute job',
    topic: 'Cost',
    sketch: 'clock',
    body: `It cost almost $85 a month, for tables nobody read.

The frontend needed fresh ad images, and the media links expired within minutes. So I scheduled a fetch every 15 minutes while the backend team downloaded a year of images. It worked. I was so relieved that I skipped the last step: turning the fetch off.

## Why it added up

A forgotten daily job runs 30 times a month. A forgotten 15-minute job runs 2,880 times. One table alone scanned 10.87 TiB in 30 days.

## How I found it

180 days of query history showed six tables with writers but no readers. I stopped the feeds first, then dropped the tables.

**What I do now:** a one-off feed gets its end date the day I create it, not the day I remember it.`,
  },
  {
    id: 'delete-ten-rows',
    title: 'Delete 10 rows, pay for the whole table',
    topic: 'Cost',
    sketch: 'receipt',
    body: `That's how on-demand BigQuery bills a DELETE on a table that isn't partitioned.

You pay for two things:

- the bytes the statement itself reads
- the size of the table before the change

Delete 10 rows from a 10 GiB table and you're billed at least 10 GiB. Run it hourly and that's 24 full-table bills a day.

## The fix

Partition on the column your DELETE filters by. The second part shrinks to just the partitions it touches.

**Quick check:** does the WHERE filter the partition column with a constant? A dry run shows the estimated bytes.`,
  },
  {
    id: 'ai-workflow',
    title: 'AI drafts. I decide.',
    topic: 'How I work',
    sketch: 'gate',
    body: `I'm a data engineer, not an AI engineer. I use coding agents every day, inside limits I set.

{{ai-steps}}

## What the rules block

A small check reads every shell command before it runs. It stops the agent from:

- deleting files
- installing packages
- committing or pushing code

## What stays with me

- Design choices, above all data models. The agent can challenge my reasoning, but I choose.
- Commands on production servers. It explains them, and I run them.
- The last look at every change.

**Why so strict?** If the agent runs everything, I end up with a working system I don't understand.`,
  },

  // No body: the text and drawings come from notebook/, a copy of my internals-notebook repo. The id is the folder name.
  ...[
    ['disk-is-slow', 'Why reading and writing a disk is slow', 'disk', 4],
    ['startup', 'What a database does when it starts', 'power', 3],
    ['pages', 'From an OS page to a database page', 'page', 5],
    ['buffer-pool', 'The buffer pool: pin, lock, dirty, flush', 'pool', 4],
    ['create-table', 'What CREATE TABLE really does', 'table', 3],
    ['insert-one-value', 'Inserting one value: the check, then the write', 'row', 5],
    ['insert-3', 'The journey of INSERT 3', 'journey', 4],
  ].map(([id, title, sketch, minutes]) => ({ id, title, topic: 'Database internals', sketch, minutes })),
];

// The same notes on GitHub Pages.
export const notebook = {
  home: 'https://mdfakrulislamtaraque.github.io/internals-notebook/',
  drawings: 'https://mdfakrulislamtaraque.github.io/internals-notebook/drawings/',
};
