(() => {
  'use strict';
  const colors = {
    ink:'#173a35', muted:'#536b62', line:'#bccbc1', teal:'#137664', mint:'#c7ead8',
    orange:'#bb542e', peach:'#f5c3a7', gold:'#dfac40', cream:'#f7e8b2', paper:'#fffdf3',
    navy:'#183b35'
  };
  const paint = value => colors[value] || value;
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const txt = (x,y,s,size=18,color='ink',weight=550,anchor='middle') =>
    '<text x="'+x+'" y="'+y+'" fill="'+paint(color)+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+esc(s)+'</text>';
  const rect = (x,y,w,h,fill='paper',stroke='line',radius=8) =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+radius+'" fill="'+paint(fill)+'" stroke="'+paint(stroke)+'" stroke-width="1.6"/>';
  const line = (x1,y1,x2,y2,color='line',width=2,dashed=false) =>
    '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="'+paint(color)+'" stroke-width="'+width+'" stroke-linecap="round"'+(dashed?' stroke-dasharray="5 5"':'')+'/>';
  function arrow(x,y,u,v,color='teal'){
    const a=Math.atan2(v-y,u-x);
    return line(x,y,u,v,color,2.4)+line(u-9*Math.cos(a-.55),v-9*Math.sin(a-.55),u,v,color,2.4)+line(u-9*Math.cos(a+.55),v-9*Math.sin(a+.55),u,v,color,2.4);
  }
  const group=(x,y,markup)=>'<g transform="translate('+x+' '+y+')">'+markup+'</g>';
  const glyphs={
    ticket:'<path d="M5 18h38v6a4 4 0 0 0 0 8v6H5v-6a4 4 0 0 0 0-8z"/><path d="M31 18v4m0 4v4m0 4v4M12 25h12m-12 6h8"/>',
    seat:'<rect x="11" y="7" width="26" height="25" rx="6"/><path d="M7 24a3 3 0 0 1 6 0v5h22v-5a3 3 0 0 1 6 0v9a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4zM13 38v4m22-4v4"/>',
    gate:'<path d="M6 42V13l5-5h9v34m9 0V13l5-5h8v34M12 14h4m18 0h4M18 27l6 5 7-5"/>',
    phone:'<rect x="11" y="3" width="26" height="42" rx="5"/><path d="M19 9h10m-8 30h6"/><path d="m17 23 5 5 10-11"/>',
    terminal:'<rect x="4" y="8" width="40" height="31" rx="4"/><path d="M4 16h40m-32 7 5 4-5 4m11 0h8"/>',
    server:'<rect x="6" y="6" width="36" height="14" rx="3"/><rect x="6" y="26" width="36" height="14" rx="3"/><path d="M12 13h2m5 0h13m-20 20h2m5 0h13"/>',
    person:'<circle cx="24" cy="13" r="8"/><path d="M7 42v-5c0-17 34-17 34 0v5z"/>',
    receipt:'<path d="M10 4l4 3 5-3 5 3 5-3 5 3 4-3v40l-4-3-5 3-5-3-5 3-5-3-4 3z"/><path d="M16 14h16m-16 7h13m-13 9h16"/>',
    shield:'<path d="M24 3 40 9v13c0 10-9 18-16 22C17 40 8 32 8 22V9z"/><path d="m16 23 6 6 11-12"/>',
    clock:'<circle cx="24" cy="24" r="18"/><path d="M24 13v12l8 5"/>',
    code:'<path d="m15 13-10 11 10 11m18-22 10 11-10 11m-6-26-6 30"/>',
    check:'<path d="m8 24 11 11L40 13"/>',cross:'<path d="m12 12 24 24m0-24L12 36"/>',
    search:'<circle cx="20" cy="20" r="13"/><path d="m29 30 13 13"/>',
    card:'<rect x="3" y="10" width="42" height="29" rx="5"/><path d="M4 19h40M10 30h8"/>'
  };
  function icon(kind,cx,cy,size=66,color='teal'){
    return '<svg x="'+(cx-size/2)+'" y="'+(cy-size/2)+'" width="'+size+'" height="'+size+'" viewBox="0 0 48 48" fill="none" stroke="'+paint(color)+'" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+(glyphs[kind]||glyphs.ticket)+'</svg>';
  }
  window.Art={txt,rect,line,arrow,icon,group,colors,paint,esc};
  window.LESSONS=[];
})();
