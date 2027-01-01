// Every line drawing on the site, by name. .b is the object, .r the part to look at, .hot is paid-for data.
// .s is a pale fill, .n is line only. Colours live in css/base.css. House rule: no faces on anyone or anything.

const wide = {
  // a long bill, then a short one
  receipt: '<g class="b"><path d="M22 8h46v88l-8-6-7 6-8-6-8 6-7-6-8 6z"/><path class="n" d="M31 22h28M31 34h28M31 46h20M31 58h28M31 70h16"/></g><path class="r n" d="M80 52h26M98 43l10 9-10 9"/><g class="r"><path d="M116 34h34v40l-6-5-6 5-5-5-6 5-5-5-6 5z"/><path class="n" d="M124 46h18M124 57h10"/></g>',
  // a table with a few blocks read, under a magnifier
  scan: '<g class="b"><path d="M16 14h100v76H16z"/><path class="n" d="M16 33h100M16 52h100M16 71h100M41 14v76M66 14v76M91 14v76"/></g><path class="r hot" d="M66 33h25v38H66z"/><circle class="b n" cx="88" cy="56" r="32"/><path class="b n" d="M111 79l26 23" stroke-width="7"/>',
  // a clipboard with ticks
  checks: '<g class="b"><path d="M42 14h76v88H42z"/><path class="s" d="M64 6h32v16H64z"/><path class="n" d="M78 38h30M78 60h30M78 82h30"/></g><path class="r n" d="M52 37l6 7 11-14M52 59l6 7 11-14M52 81l6 7 11-14"/>',
  // a stopwatch
  clock: '<g class="b"><path class="s" d="M70 6h20v12H70z"/><circle cx="80" cy="60" r="42"/><path class="n" d="M80 24v7M80 89v7M44 60h7M109 60h7M112 24l8-8"/></g><path class="r hot" d="M80 60V32a28 28 0 0 1 24 14z"/>',
  // a loudspeaker feeding a database feeding a chart
  ads: '<g class="b"><path d="M10 48l32-18v50L10 62z"/><path class="n" d="M50 42c7 7 7 19 0 26M16 64l5 18h9l-4-15"/><path class="s" d="M68 36c0-10 34-10 34 0v40c0 10-34 10-34 0z"/><path class="n" d="M68 36c0 10 34 10 34 0M68 56c0 10 34 10 34 0"/><path class="n" d="M114 92h40M120 92V70M132 92V56"/></g><path class="r n" d="M146 92V34M139 42l7-10 7 10"/>',
  // three linked servers and a text message
  servers: '<g class="b"><path d="M12 46h34v54H12zM63 46h34v54H63zM114 46h34v54h-34z"/><path class="n" d="M19 60h20M19 73h20M70 60h20M70 73h20M121 60h20M121 73h20M46 88h17M97 88h17"/></g><g class="r"><path d="M48 6h64v24H86l-7 10-6-10H48z"/><path class="n" d="M58 18h44"/></g>',
  // three people (blank heads) round one clipboard
  people: '<g class="b"><circle cx="30" cy="34" r="12"/><circle cx="130" cy="34" r="12"/><path d="M12 86c0-46 36-46 36 0zM112 86c0-46 36-46 36 0z"/><path class="s" d="M58 22h44v66H58z"/><path class="n" d="M6 88h148M66 78V60M76 78V50"/></g><path class="r n" d="M86 78V40M95 78V56"/>',
  // a sensor sending to a finished report
  report: '<g class="b"><path d="M12 56h32v36H12z"/><path class="n" d="M28 56V42M18 36c5-8 15-8 20 0M12 28c9-13 23-13 32 0"/><path d="M74 8h62l12 12v80H74z"/><path class="n" d="M86 26h34M86 88h48M86 40v48"/></g><path class="r n" d="M52 74h14M60 68l7 6-7 6M92 78l12-14 11 7 17-25"/>',
  // database internals: a disk with its arm
  disk: '<g class="b"><path d="M22 8h104v94H22z"/><circle class="s" cx="68" cy="55" r="36"/><circle cx="68" cy="55" r="7"/></g><path class="r n" d="M114 90L84 46M107 90h14" stroke-width="3"/>',
  // a server with a power switch
  power: '<path class="b" d="M20 12h74v86H20z"/><path class="b n" d="M32 30h50M32 48h50M32 66h30"/><circle class="r" cx="112" cy="66" r="28"/><path class="r n" d="M103 56a14 14 0 1 0 18 0M112 48v16"/>',
  // one page: header, pointers, rows
  page: '<path class="b" d="M42 6h76v98H42z"/><path class="b s" d="M42 6h76v16H42z"/><path class="r" d="M50 29h12v9H50zM67 29h12v9H67zM50 74h60v10H50zM50 89h60v10H50z"/>',
  // slots in memory, one of them in use
  pool: '<path class="b" d="M14 14h40v36H14zM60 14h40v36H60zM106 14h40v36h-40zM14 58h40v36H14zM106 58h40v36h-40z"/><path class="r s" d="M60 58h40v36H60z"/><path class="r n" d="M70 70h20M70 82h12"/>',
  // an empty table with a key
  table: '<path class="b" d="M16 12h92v84H16z"/><path class="b s" d="M16 12h92v20H16z"/><path class="b n" d="M62 12v84M16 53h92M16 74h92"/><g class="r"><circle cx="128" cy="42" r="13"/><path class="n" d="M128 55v42M128 84h12M128 96h9"/></g>',
  // a row going into a table
  row: '<path class="b" d="M62 12h84v86H62z"/><path class="b n" d="M62 34h84M62 76h84M104 12v22M104 76v22"/><path class="r s" d="M62 34h84v42H62z"/><path class="r n" d="M14 55h36M41 46l10 9-10 9"/>',
  // memory, then a log, then the disk
  journey: '<path class="b" d="M10 14h48v34H10z"/><path class="b n" d="M20 26h28M20 36h18"/><path class="r s" d="M70 40h34v42H70z"/><path class="r n" d="M78 52h18M78 62h18M78 72h10"/><path class="b" d="M116 72c0-9 34-9 34 0v22c0 9-34 9-34 0z"/><path class="b n" d="M116 72c0 9 34 9 34 0M64 31h22v5M108 60h24v4"/>',
  // AI loop
  plan: '<g class="b"><path d="M20 20h84v72H20z"/><path class="n" d="M34 38h24v16H34zM70 62h22v16H70zM58 46h22v16"/></g><path class="r" d="M100 78l34-52 13 8-34 53-15 7z"/>',
  laptop: '<g class="b"><path class="s" d="M34 18h92v58H34z"/><path d="M18 78h124l-9 16H27z"/><path class="n" d="M48 34l10 8-10 8M68 50h20"/></g><path class="r n" d="M108 28v16M100 36h16"/>',
  gate: '<path class="b s" d="M80 8l38 13v28c0 27-20 42-38 50-18-8-38-23-38-50V21z"/><path class="r n" d="M62 36l36 36M98 36L62 72"/>',
  approve: '<g class="b"><circle cx="56" cy="30" r="15"/><path d="M28 98c0-62 56-62 56 0z"/></g><g class="r"><path d="M96 36h46v46H96z"/><path class="n" d="M105 58l9 11 20-25"/></g>',
};

const small = {
  cap: '<path class="b s" d="M8 27l24-11 24 11-24 11z"/><path class="b n" d="M18 32v11c6 7 22 7 28 0V32M56 27v14"/>',
  code: '<path class="b s" d="M15 16h34v24H15z"/><path class="b n" d="M8 47h48M26 23l-5 5 5 5M38 23l5 5-5 5"/>',
  server: '<path class="b s" d="M12 13h40v16H12zM12 35h40v16H12z"/><path class="b n" d="M20 21h2M20 43h2M30 21h14M30 43h14"/>',
  db: '<path class="r" d="M14 18c0-9 36-9 36 0v28c0 9-36 9-36 0z"/><path class="r n" d="M14 18c0 9 36 9 36 0M14 32c0 9 36 9 36 0"/>',
  flow: '<path class="b s" d="M6 22h18v20H6z"/><path class="r" d="M42 20c0-7 18-7 18 0v24c0 7-18 7-18 0z"/><path class="b n" d="M26 32h13M34 26l6 6-6 6"/><path class="r n" d="M42 20c0 7 18 7 18 0"/>',
  coin: '<circle class="b s" cx="25" cy="30" r="18"/><path class="b n" d="M25 20v20M31 24c-5-4-13-2-11 3 2 4 11 2 11 7 0 4-8 5-12 1"/><path class="r n" d="M52 18v30M44 40l8 9 8-9"/>',
  rack: '<path class="b" d="M6 12h14v42H6zM25 12h14v42H25zM44 12h14v42H44z"/><path class="r n" d="M10 20h6M29 20h6M48 20h6"/><path class="b n" d="M10 30h6M29 30h6M48 30h6M10 40h6M29 40h6M48 40h6"/>',
  shield: '<path class="b s" d="M32 6l22 8v17c0 14-11 22-22 27-11-5-22-13-22-27V14z"/><path class="r n" d="M22 31l8 9 13-17"/>',
};

// Drawings are decoration: the words beside them carry the meaning, so screen readers skip them.
export const sketch = name =>
  wide[name]
    ? `<svg class="sketch" viewBox="0 0 160 110" aria-hidden="true">${wide[name]}</svg>`
    : `<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true">${small[name] || ''}</svg>`;
