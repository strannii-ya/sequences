const d={
 bluetooth:'M5 6l13 12-6 4V2l6 4L5 18',
 more:'M12 5h.01M12 12h.01M12 19h.01',
 share:'M12 15V2m-4 4 4-4 4 4M8 9H5q-1 0-1 1v10q0 1 1 1h14q1 0 1-1V10q0-1-1-1h-3',
 addSquare:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM12 7v10M7 12h10',
 menu:'M3 5h18M3 12h18M3 19h18',
 book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
 bookmark:'M6 4q0-2 2-2h8q2 0 2 2v18l-6-4-6 4Z',
 music:'M9 17V5l12-3v13M9 9l12-3M9 17a3.5 2.8 -15 1 1-7 1.5A3.5 2.8 -15 1 1 9 17M21 15a3.5 2.8 -15 1 1-7 1.5A3.5 2.8 -15 1 1 21 15',
 note:'M15 17V3l5 4M15 17a4 3 -20 1 1-8 2 4 3 -20 1 1 8-2',
 piano:'M2 4h20v16H2ZM7 4v9h2V4m6 0v9h2V4M8 13v7m8-7v7',
 build:'M3 5h11m4 0h3m-7-2v4M3 12h4m4 0h10M7 10v4M3 19h10m4 0h4m-8-2v4',
 glossary:'M20 21H6a3 3 0 0 1 0-6h14V2H6a3 3 0 0 0-3 3v13M9 7h6M18 15v6',
 settings:'M9 4l1-2h4l1 2 2 1 2-.3 2 3.5-1.6 1.6v4.3L21 16l-2 3.4-2-.4-2 1-1 2h-4l-1-2-2-1-2 .4L3 16l1.5-2V10L3 8l2-3.4L7 5ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
 folder:'M2 6q0-2 2-2h5l2 2h9q2 0 2 2v10q0 2-2 2H4q-2 0-2-2ZM2 9h20',
 trash:'M3 6h18M9 3h6M5 6l1 14q0 1 2 1h8q2 0 2-1l1-14M10 10v7m4-7v7',
 play:'M6 4q0-1.3 1-.7l13 8q1 .7 0 1.4l-13 8q-1 .6-1-.7Z',
 stop:'M5 5h14v14H5Z',plus:'M5 12h14M12 5v14',check:'M4 13l5 5L20 6',
 volume:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q6 7 0 14',
 reset:'M4 5v6h6M4 11a8 8 0 1 1 1 6',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 close:'M5 5l14 14M5 19L19 5',save:'M4 14v5q0 2 2 2h12q2 0 2-2v-5M12 3v13m-5-5 5 5 5-5',
 edit:'M4 16 17 3q1-1 3 1t1 3L8 20l-5 1ZM15 5l4 4',chevron:'M5 9l7 7 7-7',
 repeat:'M16 2l4 4-4 4M20 6H7q-4 0-4 4v2m5 10-4-4 4-4M4 18h13q4 0 4-4v-2',
 search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0ZM15 15l6 6',
 tasks:'M9 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9ZM8 12h8m-8 5h8',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7'
};
export function icon(name){
 return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="${['play','stop'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d[name]||d.note}"/></svg>`
}
