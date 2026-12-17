const DLW="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAwCAYAAAChS3wfAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyhpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDkuMS1jMDAyIDc5LmRiYTNkYTNiNSwgMjAyMy8xMi8xNS0xMDo0MjozNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjYgKE1hY2ludG9zaCkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6NTY1MkFBNTYxM0ZDMTFFRkIzMkRERjQ4NjU2NERFRDciIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6NTY1MkFBNTcxM0ZDMTFFRkIzMkRERjQ4NjU2NERFRDciPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDozQTA4QUNDMzEzRkMxMUVGQjMyRERGNDg2NTY0REVENyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDozQTA4QUNDNDEzRkMxMUVGQjMyRERGNDg2NTY0REVENyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PnzCexMAAAhhSURBVHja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",DLB="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAwCAYAAAChS3wfAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyhpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDkuMS1jMDAyIDc5LmRiYTNkYTNiNSwgMjAyMy8xMi8xNS0xMDo0MjozNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjYgKE1hY2ludG9zaCkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MUNEMzdDRjQxM0ZEMTFFRkIzMkRERjQ4NjU2NERFRDciIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MUNEMzdDRjUxM0ZEMTFFRkIzMkRERjQ4NjU2NERFRDciPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoxQ0QzN0NGMjEzRkQxMUVGQjMyRERGNDg2NTY0REVENyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDoxQ0QzN0NGMzEzRkQxMUVGQjMyRERGNDg2NTY0REVENyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PiWwVLYAAA8iSURBVHja5Fp5bFVVHu5butNSlpa9MBBEcBRLEchQAkgYwXQACRDoFCaISIiAkBkgGdTGzhBDcFIxJMhQkAASQChMQAlCgsHSkUVgbOq0solU9lK6vC6vb5nve57fy+/dvleIZv4Qb3Lffffcc84953e+77eda/P7/VE86urq4oYNG3aisrLyNz6fzxYTE+NpaGiIb2lpiYmOjm622+1RKLejqi02NrYZzxKcTqfH6/X68czucDg8qOvEXz+eN7lcrni088XFxTVJO9Rxs2+0icV7bajr9Xg8bG7Dcz/qt+D0uN3uaNSxo66D77fZbD6e+B+NceGxm2W6jRf92fE80AaPPLyibgv++/lOvgvXmE6dOv1w7ty5EWlpaTWBiVMAPG/fvt0pKSnpPose5xNCcV29erW7zNseZQ5IyMOVjnr8D6IkWm6c8sfAzB984HS6Bw0adD4+Pj4AbUA+DsUOQglQbiGEcfXW19cnEoIsQ13CMxpnLP67CH32Czg70Uc86jSjjMLmIGyAfxTbEtrmnV6eOGygUEJiYmKTaU9Yewl7Uoy04IJxRUk9Us1QMNZQmvd+0hD9+a5du9YP/5PMPNmPNygOgUJ1dXVSamrqDwKVkSNHfibPeHKwOMnfwD0nwmtzc3NgInJv6tp0Wz5jmbkG7tkPBBW4YuD8H+yb18bGRgev0ob/1b1NyvR7rSf7ZZ3s7OwimRdpfvPmzVSpE0QABuCUleDRsWPHWo0bSDTKdCKICVzBKb8VY5S+vmddKTP9BMqoWA39QvrmPZSn1/LuiP1HOrD6gSuUcqOUQXBOorQVBRISElzUvKqi/eeSjaujJhgs0/dycKUoF0Lc3BNFhHjY+gZFNi0MUo6Qt9bVkCdNDH1+FMAqHOBHe1KgqakpUQ0oROyFhYU569evX2p0BUdEbtrB03r+b9euXX1eXt7fQZ2zgFjnKVOm7IZp7cC2r7/++nsLFizYVlVV1X7ixIn7sQIJ5CzK18+ZM2cXLdCECRMOAvZJmECzGWgMIUqzmJycXJOfn79q/PjxJdQ9b7311or9+/fPAP1ooj1EE4WFRYsFje+sWLHincmTJ3+m5uLU/1999dUNQDjNYHNUJHMB3uzTfKKgHmZiJk2atIt1L168mK7LV65cmc/yioqKPrp8+fLlgXIoqW70Edrqe9asWYWsW15e3udh4xg+fPhxPfZp06btiFSXK+mJAN9ofQ/l8eBhkOcKGI56wTuXfiRolBU27/AbivjB+ca2+qbDw+vdu3e7PGwcoHODZVyOCFX9dlQOOzF6U/oeAwy5x6rmFRQULED7Gt2hCICWTgphEqXcJxw3A4sLV3/q1KnbcExLT0+/otUEf0hVPY758+e/t3379ulLly5drZVoWwIJTNxud2Mx6u0nTpwYc/LkySEff/xxNibZoB0j3YLup77PycnZAw7/k1xWWtdrVtYmLrbhs10pI58ywVLu1z7I6NGji2fPnr0Pbus9tSC2cJMbM2bM57m5uXtB2UNSRhfegmabmldLUVHRhNLS0kFlZWVPOTMzM8tMo28gqToowgSzOiEUgMJx6nu+hKuhFYx4ktTGVFbKbHnF57ACzQjIqWEKxDTq57rMKN3gce/evW7GbNeNGzfuE743IyPjtIUCMWosnqFDh/6nV69et0PMICYYq00K0BDiFtMDtCCCgYmHAZGq41MCCC4VtHuMEZBXhKGFinLC0W2FLJ4HF6Fz586MU6JgbRrCCRGTLjt27Fh2WN/3x2BLkBTwJIPPtKLAA4cVtla4agFA0bVQCGpCYkYduv6DBw/ahxuYmFoNfyOwWCt0a2trk7UDpsZhe5hSND5GcJH0YtqtHpt6YYpFilYlaRP3NIwC9VsGKhMM4TroFmcQ4NHKUWjIUFrK4FO0U8owqEdqampSHiYA+i5qIQNHK0+QXNZ81tA23GnR9ykpKTW0DFp7G1sesCDa+5J+GaOb3EBIObT4H+kESfm77767Ekp5OvyJgco1Fwq4MLYWMbkcw1dfffXUkiVL3hc9An5f3blz5ytAp9fUcSmF6AiZp56w1ugaJqQG+DVOC2DTpk1/Onz48A2sVlDj4oXNRsohVkAUKiHPAah3Bip9+eWXz4E+cVIOx6g/T7mHOSxfvHjxBjMuu0YXJleP+L5vSUnJ81J2+fLl/hyzCEArZHqxxpMNFQDNnjZ9emWprM6fPz9MC2Djxo1/tkJNzI8xWdoKeIxyq4feaABvRWgt1neFO+7fv9/1iy+++F3v3r33cWIaRbQgWIRYXZ8ZKT1pHeRpk2rVATZbKHFD7LVV+YQ7BAGEolaCwkHqEd2PCGzgwIEVWgh9+/b9BjHFMfEO6+vrUz744IOF0p3um1To0aPH9W7dul3X+krrFKbgtA5gGq+VAChZbQXotWl6gFfaK4vq0KHDXfDyVteuXW/grIQZKoE3tk45QjZVt04lPDxWxTp37tztmqcIO/5WXFw8nv1aFTRXXPdN6owdO/bUSy+9tEcthFfoZbUmfD8Q4m5FAQkc1OqkKCekBQFF0blz50ZJ9d27d0/GpL/By3wmGnTJhIym96u+kozJcmiHp3379nUSeutBCmQtq+gwdOigESC0DTFtdrtDo5nJUe2UaV/EaXEobMqra7LY0hC6wCPzwDmpCUcFrKabpo1ZG2PXncaPTwGck1SAVScrxvrgcpT2GC3epN+0qbeMyyaJDiVAwpxzkAV0W0xyawpQglqK2jMzZi8kaMJE4iPpAsJSu9JMZRsl2Cj/xS+XSWgEUBg6oaIpACHFWN4VY4Tl0O01hdEmWidEgMS4VgIwvNGmz2mZcEgUJk5MuANOVBJfJPdQUjeCWlZBUyZKWugEDN1yo83dVh5rU637IOpUe+ozrSfitUIPoZB2KXXEZ4FNK1Oi+RkGAQ5LLqFOmmlk4B314fQP0OYKk2f0Rsj7uY0AGhQFGxh3qLbNOj2GZ8G6zkmTJu1wuVwdqqqqOsHd7BQONuEmDB3QEEkA1qQluN+OmxEVFRX9tBeGSceaSfg0ZCsrK7tdunSplyBB+wq6PQ+mz+H4dIeijdWm0fgKPo0Ss9DxkydPPoDxNzJ1HzElhtDykE4rvf322yv086NHj2ZFSkefPn362ZC0k93uBpxrMZBGXZ6fn7+c9THhNFiRB7o+6rqM/xAoGzVq1BHWhUM0VPfBDBPoW8c2UgaH6SIXUKXEtkWap9MEF61SRoBtqyxKWwkSfYhkdXpNh7YqxL0jOkCbR9a3puREH0hMYIn1Y6zZLO1YMdyOECa77XBwymGP71lyeIRWvAXWHkt4HNE1HDBgwJWsrKwjbXmNTz755IXs7OzPxEFCf5HcYS+drpdffnmzaffdzJkzN7dBv+bXXnvtfa0DdPwv8QM3SCDMmzbE6gmw0/E3btzoAo+qGBo8kMomBRAA/UEa3bp1K/XMmTNPg4PRNGeY4ClcI+4lIkxNABWGMK/PLS6aOjotVIJcoWeeeea/GESjIAAR3W+5mlrXEL50sLp06XIHZ5VadRsCqEyMO45GxWyV+ehoAf6V6LtCjwVe4u4DBw7MMMJuwryy+vfvfy2whyA8gSCSKGnhBhTF7kgc/6WdOTk5hWp3uO7777/v0mp3mBzVpsiaFP0lH5h0k3aotL5x6q0mLYCvv/46Y926dfMJLcKY/jq9ONpjelIwmUncDaK5oTfGOJ8amSaHThNhDoo0MeKT3STaYKa7UMdPGpH3TG4whiCcGcD42CHuoUgb6PWxjPRBfTezQnR5GVbzirigI8dDmnCMtDJ8H3eL6dWajyzsx48f/73WfSHpPYECdAA/kKh63D+QMAmUnq0oQK1pTYM9jgeVsPZqdYTnNx9BPO4CCNmec+rvARDjT4f5Smacbj4uYhCUSP6Zj5Mc8A8SjdtKj42emJcKlCbFKBhuWTMh4hUXmkqHnARXm/gdAvlOflNfUBeA24n8HoB9MQtkPrbiB1ROmOXEtLS0+2xjUvFu9M1Y22ZgzQ+x3EaHUIWwrQc6pAnjSmBQxDEwfc+8AMP89PT0W1EqvRT1az7sUb/yw/moFZcsWbL2woULGf369SvfsmXLIsIdliN17ty5G2naZsyYsW/RokVbTp48mfnmm2+uprIhtKlYGRvA77+1efPmRcwPLly4cE1ZWdnTQJ+TiRWU1XI7rKCgYDk8tO/Q/8ytW7fOgQfp2rVr1zxQshbu79br16/3ffHFF/evWrWqQMa1du3ahQcPHpxC1xzvSybMmbxBu1zzEUTbx6N6U0OGDCkRU1JSUjKYZatXr14mZZjUeyxbs2bNYil74YUX/qXbQYBPsM7AgQPP8r5Hjx7f8UsSeQ53dTyfQ9jvSKTHr0dYhrqXWQZBfKjHlZubu0Haw+PbNG/evA2IBf4BXdbuUeb1yAhQSQ3u3Pxlz549s7dt2zbX6m1xv1DSXTt37pxVXFw8Fm41t669EkDJygA1O99444188dNl24yKUfYRpEx2h3XWyrwvoNG7du36w0cffTT//0YBnbL69NNPpwKGpRUVFU9bw2W9JQaz2o4JC0mzJycnN1y5ciW9tLR0CMv27t2bc+rUqUwj4Nug12XJHlsTtRLe6iiUu85A42j+r6qqSgXazjIZg4CoHBZttvXrsp+lBOmy6s1LQH2N/nJDYnLJzRkT6ZMUICfA1cREXeB2rZl0dffu3W+bWCTp22+/fUIyRNZUmeQEdV6B78DKB03a4MGDL4wYMeLfGRkZF8J9WfazEEDby2tmZubnUDYpGOyzw4cPP1pdXZ2G/4NlgCo5ycnWwfbX6bx9ampqVZ8+fS7dvHkzHQrt0LJlywqAhNn8cuzatWu9dEJWf0soSRu9Y0y6YTxn4OtP4JZbYWHhK4+y6j8JAbISPXv2vAMtn8dgJy8vLx8v1J+/6F0YBzdQDx06NFGSErIxKtkkWIJBRUVFU7Q7LttXapPVrz+EQCjbb8eOHdNhbZ7TyVpmqTds2JC7b9++iUeOHBndxodRPw0BmCAp0ILVj50+ffon5eXlf83KyjrLhArnJFDnHh2UVzV3g7C6GyXaHjBgQKmks/jFNtscPnx4Cs6paNuEZ9UwgZfVxkoDFF+NCBZIoBJ0nzhxYjTO52fNmvXhyJEjz2ABAuU0u4sXL95uqHULJrM/zGf9w+b1PwEGAG0pbIYG5EM4AAAAAElFTkSuQmCC";
const SAMPLE={theme:"classic",sub:"Leaderboard",foot2:"",ct:null,slotStart:1,players:"",smash:"",logo2:"",hero:"",info1:"",info2:"",info3:"",banner:"",brand:"TPX",title:"Daily scrims",heading:"Overall standings",foot:"",font:"Bebas Neue",slots:8,
c_head:"#d6102a",c_tot:"#d6102a",c_bg:"#c4c4c6",c_row:"#1b1b1f",c_rank:"#26262c",c_txt:"#ffffff",
s_mp:false,s_win:false,s_place:true,s_kills:true,sort:true,teamDef:true,logo:"",styles:{},kmult:1,hlN:0,hlC:"#f0b51c",scale:2,size:"auto",
teams:[],matches:0,ptab:"10,6,5,4,3,2,1,1",tb:"kills"};
let S;
try{S=JSON.parse(localStorage.getItem("ptm2")||"null")}catch(e){S=null}
if(!S)S=JSON.parse(JSON.stringify(SAMPLE));
S=Object.assign(JSON.parse(JSON.stringify(SAMPLE)),S);
const $=id=>document.getElementById(id);
const txt=["players","smash","slotStart","info1","info2","info3","banner","brand","title","heading","sub","foot2","foot","font","slots","c_head","c_tot","c_bg","c_row","c_rank","c_txt","kmult","hlN","hlC","scale","size","matches","ptab","tb"];
const chk=["teamDef","s_mp","s_win","s_place","s_kills","sort"];
function save(){try{localStorage.setItem("ptm2",JSON.stringify(S))}catch(e){const m=document.getElementById("msg");if(m)m.textContent="Could not auto-save in this browser. Use Save backup to keep your work."}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function lumOf(h){h=String(h||"").replace("#","");if(h.length===3)h=h.replace(/./g,"$&$&");const n=parseInt(h,16)||0;return(.299*(n>>16&255)+.587*(n>>8&255)+.114*(n&255))/255}
function tsrc(t){if(!t)return "";if(t.logo)return t.logo;return S.teamDef?(lumOf(S.c_row)>.6?DLB:DLW):""}
function tl(t){const u=tsrc(t);return u?`<img class="tl" src="${u}" alt="">`:""}
function tli(t){const u=tsrc(t);return u?`<img class="tli" src="${u}" alt="">`:""}
function pad(n){n=Math.max(0,+n||0);if(!Number.isInteger(n))return ""+n;return n<10?"0"+n:""+n}
function zig(w,h,color){let p=[`0,${h}`],x=0,i=0;while(x<w){p.push(`${x},${h-4-((i*37)%13)*1.4}`);x+=7+(i*11)%9;i++}p.push(`${w},${h}`);
 return `<svg class="tear" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><polygon points="${p.join(" ")}" fill="${color}"/></svg>`}
const MN=()=>Math.max(0,Math.min(12,Math.floor(+S.matches)||0));
function pts(r){const a=String(S.ptab||"").split(",").map(x=>+x||0);return r>0?(a[r-1]||0):0}
function derive(t){const n=MN();if(!n)return{};let mp=0,win=0,place=0,kills=0;
 for(let i=0;i<n;i++){const e=t.ms&&t.ms[i];if(!e)continue;const r=+e[0]||0,k=+e[1]||0;if(!r&&!k)continue;mp++;if(r===1)win++;place+=pts(r);kills+=k}
 return{mp,win,place,kills}}
function computed(){
 const m=isNaN(+S.kmult)?1:+S.kmult;
 let ts=S.teams.map(t=>{const d={...t,...derive(t)};d.tot=Math.round(((+d.place||0)+(+d.kills||0)*m)*100)/100;return d});
 if(S.sort){const ks=({kills:["kills","win"],wins:["win","kills"],place:["place","kills"]})[S.tb]||["kills","win"];
  ts=ts.slice().sort((a,b)=>{if(b.tot!==a.tot)return b.tot-a.tot;for(const k of ks){const d=(+b[k]||0)-(+a[k]||0);if(d)return d}return 0})}
 return ts}
function sizeUI(){const fx=S.size&&S.size!=="auto";$("scale").disabled=fx;$("scale").title=fx?"Quality is set by the export size":"";
 $("sizeInfo").textContent=fx?"The table stretches to fill this size: rows and spacing grow, and landscape makes the poster wider. Very tall tables are shrunk to fit, so use Story for many teams.":"Image keeps the poster's own shape. Use Quality to make it sharper."}
function render(){sizeUI();{const w=$("slotStartWrap");if(w)w.style.display=(S.theme==="slot"||S.theme==="slot2")?"":"none"}
 const f=`'${S.font}','Bebas Neue',Impact,sans-serif`;
 const cols=[["mp","MP"],["win","Win"],["place","Place"],["kills","Kills"]].filter(c=>S["s_"+c[0]]);
 const grid=`64px 1fr ${cols.map(()=>"92px").join(" ")} 104px`;
 let ts=computed();
 if(S.theme==="summer"){summer(ts,f);fit();save();return}
 if(S.theme==="clean"){clean(ts,f);fit();save();return}
 $("poster").dataset.w="";
 if(S.theme==="custom"){custom(ts,f);fit();save();return}
 if(S.theme==="pm"){pm(ts,f);fit();save();return}
 if(S.theme==="gf"){gf(ts,f);fit();save();return}
 if(S.theme==="slot"){slot(f);fit();save();return}
 if(S.theme==="slot2"){slot2(f);fit();save();return}
 if(S.theme==="tnr"){tnr(ts,f);fit();save();return}
 if(["war","neon","gold","ice"].includes(S.theme)){war(ts,f);fit();save();return}
 const n=Math.max(ts.length+Math.max(0,+S.slots||0),0);
 let rows="";
 for(let i=0;i<n;i++){const t=ts[i];
  rows+=`<div class="r" style="grid-template-columns:${grid};background:${S.c_row}">
   <div class="n" style="background:${t&&i<+S.hlN?S.hlC:S.c_rank};${t&&i<+S.hlN?"color:#111;":""}height:100%;display:flex;align-items:center;justify-content:center">${t?pad(i+1):""}</div>
   <div class="t">${tli(t)}${t?esc(t.n):""}</div>
   ${cols.map(c=>`<div>${t?pad(t[c[0]]):""}</div>`).join("")}
   <div class="tot" style="background:${S.c_tot}">${t?pad(t.tot):""}</div></div>`}
 $("poster").style.cssText=`background:${S.c_bg};color:${S.c_txt};font-family:${f}`;
 $("poster").innerHTML=`<div class="hd" style="background:${S.c_head}"><div class="dots"></div>
  <div class="brand"><img src="${S.logo||DLW}" alt=""><span>${esc(S.brand)}</span></div>
  <div class="ttl">${esc(S.title)}</div><div class="big">${esc(S.heading)}</div>${zig(800,26,S.c_bg)}</div>
  <div class="body"><div class="cols" style="grid-template-columns:${grid}"><div class="n">#</div><div class="t">Team</div>${cols.map(c=>`<div>${c[1]}</div>`).join("")}<div>Total</div></div>${rows}
  ${S.foot?`<div class="foot">${esc(S.foot)}</div>`:""}</div>`;
 $("poster").dataset.rows=Math.max(n,1);$("poster").dataset.cap=40;
 fit();save();
}
function layout(){
 const p=$("poster"),BW=+p.dataset.w||800;p.style.transform="none";p.style.width=BW+"px";p.style.height="";p.style.setProperty("--g","0px");p.style.setProperty("--sp","0px");p.style.removeProperty("--ph");
 if(!S.size||S.size==="auto")return;
 p.style.setProperty("--ph","0px");
 const[TW,TH]=S.size.split("x").map(Number),a=TW/TH;
 let W=BW,H=p.offsetHeight;
 if(H>W/a){W=Math.min(2000,Math.max(BW,Math.round(H*a)));p.style.width=W+"px";H=p.offsetHeight}
 const Ht=Math.round(W/a);
 if(Ht>H){
  const rc=+p.dataset.rows||1,cap=+p.dataset.cap||30;
  p.style.setProperty("--g",Math.min((Ht-H)*.8/rc,cap)+"px");
  const rem=Math.max(0,Ht-p.offsetHeight);p.style.setProperty("--sp",rem/2+"px")}
 const FH=Math.max(Ht,p.offsetHeight);p.style.setProperty("--ph",FH+"px");p.style.height=FH+"px"}
function fit(){const v=$("view"),p=$("poster");layout();const PW=p.offsetWidth;const s=Math.min(1,v.clientWidth/PW);
 p.style.transform=`scale(${s})`;v.style.height=p.offsetHeight*s+"px"}
function teamList(){
 $("teams").innerHTML=S.teams.map((t,i)=>`<div class="trow">
  <input type="text" value="${esc(t.n)}" data-i="${i}" data-k="n" placeholder="Team name" aria-label="Team name">
  ${["mp","win","place","kills"].map(k=>`<input type="number" min="0" value="${(MN()>0?derive(t):t)[k]}" ${MN()>0?"disabled":""} data-i="${i}" data-k="${k}" aria-label="${k}">`).join("")}
  <button class="btn x lgb" type="button" data-lgb="${i}" title="Team logo (click to add or change)" aria-label="Team logo">${t.logo?`<img src="${t.logo}" alt="">`:"🖼"}</button><input type="file" accept="image/*" data-lg="${i}" hidden>
  <button class="btn x" data-del="${i}" aria-label="Remove team">✕</button></div>`).join("");matchList()}
$("teams").addEventListener("input",e=>{const i=e.target.dataset.i;if(i==null)return;const k=e.target.dataset.k;S.teams[i][k]=k==="n"?e.target.value:(+e.target.value||0);render()});
$("teams").addEventListener("click",e=>{const d=e.target.dataset.del;if(d==null)return;S.teams.splice(+d,1);teamList();render()});
$("teams").addEventListener("click",e=>{const b=e.target.closest("[data-lgb]");if(!b)return;const f=$("teams").querySelector('input[data-lg="'+b.dataset.lgb+'"]');if(f)f.click()});
$("teams").addEventListener("change",e=>{const i=e.target.dataset.lg;if(i==null)return;const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{const im=new Image();
  im.onload=()=>{let d=r.result;try{const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)throw 0;const m=Math.min(1,160/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*m));c.height=Math.max(1,Math.round(h*m));c.getContext("2d").drawImage(im,0,0,c.width,c.height);d=c.toDataURL("image/png")}catch(x){}
   if(S.teams[i]){S.teams[i].logo=d;teamList();render()}};
  im.onerror=()=>{$("msg").textContent="Could not read that image. Try a PNG or JPG."};im.src=r.result};r.readAsDataURL(f)});
$("clrLg").onclick=()=>{S.teams.forEach(t=>{t.logo=""});teamList();render()};
$("add").onclick=()=>{S.teams.push({n:"",mp:0,win:0,place:0,kills:0});teamList();render()};
$("reset").onclick=()=>{S=JSON.parse(JSON.stringify(SAMPLE));init()};
txt.forEach(k=>$(k).addEventListener("input",e=>{const v=e.target.value;S[k]=(k==="slots"||k==="hlN")?(+v||0):k==="slotStart"?Math.max(0,Math.min(999,Math.floor(+v)||0)):k==="kmult"?(isNaN(parseFloat(v))?1:parseFloat(v)):v;render()}));
chk.forEach(k=>$(k).addEventListener("change",e=>{S[k]=e.target.checked;render()}));
$("logo").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{const im=new Image();
  im.onload=()=>{try{const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)throw 0;
    const m=Math.min(1,500/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*m));c.height=Math.max(1,Math.round(h*m));
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);S.logo=c.toDataURL("image/png")}catch(x){S.logo=r.result}
   render()};
  im.onerror=()=>{$("msg").textContent="Could not read that image. Try a PNG or JPG."};
  im.src=r.result};
 r.readAsDataURL(f)});
function loadImgTo(inputId,key,max){$(inputId).addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{const im=new Image();
  im.onload=()=>{try{const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)throw 0;const m=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*m));c.height=Math.max(1,Math.round(h*m));
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);S[key]=f.type==="image/jpeg"?c.toDataURL("image/jpeg",.88):c.toDataURL("image/png")}catch(x){S[key]=r.result}
   render()};
  im.onerror=()=>{$("msg").textContent="Could not read that image. Try a PNG or JPG."};im.src=r.result};r.readAsDataURL(f)})}
loadImgTo("logo2","logo2",400);loadImgTo("heroPh","hero",900);
$("logo2X").onclick=()=>{S.logo2="";$("logo2").value="";render()};
$("heroX").onclick=()=>{S.hero="";$("heroPh").value="";render()};
$("logoX").onclick=()=>{S.logo="";$("logo").value="";render()};
async function exportImg(copy){
 const p=$("poster"),msg=$("msg");msg.textContent="Creating image…";
 if(typeof html2canvas!=="function"){msg.textContent="The image tool did not load. Check your internet connection and reload the page.";return}
 try{
  try{await Promise.all([S.font,"Anton","Montserrat","Pixelify Sans","Teko","Oswald"].flatMap(n=>[document.fonts.load("400 24px '"+n+"'"),document.fonts.load("700 24px '"+n+"'")]));await document.fonts.ready}catch(e){}
  fit();const PW=p.offsetWidth,H=p.offsetHeight,fixed=S.size&&S.size!=="auto";
  let TW=0,TH=0,want;
  if(fixed){[TW,TH]=S.size.split("x").map(Number);want=Math.max(1.5,Math.min(TW/PW,TH/H)*1.5)}
  else want=+S.scale||2;
  const sc=Math.max(1,Math.min(want,Math.sqrt(16000000/(PW*Math.max(H,1)))));
  const c=await html2canvas(p,{scale:sc,backgroundColor:S.c_bg,useCORS:true,logging:false,scrollX:0,scrollY:-window.scrollY,
   windowWidth:Math.max(document.documentElement.clientWidth,1100),
   onclone:d=>{const cp=d.getElementById("poster");cp.style.transform="none";const v=cp.parentElement;
    v.style.overflow="visible";v.style.height="auto";v.style.border="0";v.style.borderRadius="0";
    const st=d.querySelector(".stage");if(st)st.style.position="static"}});
  let out=c,note="";
  if(fixed){
   out=document.createElement("canvas");out.width=TW;out.height=TH;
   const x=out.getContext("2d");
   const px=(cx,cy)=>{const d=c.getContext("2d").getImageData(cx,cy,1,1).data;return "rgb("+d[0]+","+d[1]+","+d[2]+")"};
   const k=Math.min(TW/c.width,TH/c.height),dw=Math.round(c.width*k),dh=Math.round(c.height*k),dx=Math.round((TW-dw)/2),dy=Math.round((TH-dh)/2);
   const topC=px(Math.floor(c.width/2),1),botC=px(Math.floor(c.width/2),Math.max(0,c.height-2));
   x.fillStyle=topC;x.fillRect(0,0,TW,dy+1);
   x.fillStyle=botC;x.fillRect(0,dy+dh-1,TW,TH-dy-dh+1);
   const g=x.createLinearGradient(0,dy,0,dy+dh);g.addColorStop(0,topC);g.addColorStop(1,botC);
   x.fillStyle=g;x.fillRect(0,dy,TW,dh);
   x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
   x.drawImage(c,dx,dy,dw,dh);
   if(TH>=TW&&dw<TW-2)note=" The table is tall, so it was shrunk to fit. The Story size gives it more room."}
  const blob=await new Promise(r=>out.toBlob(r,"image/png"));
  if(!blob)throw new Error("too large");
  if(copy){try{await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]);msg.textContent="Image copied. Paste it into a chat or post."}catch(x){msg.textContent="Your browser blocked copying. Use Download PNG instead."}return}
  const u=URL.createObjectURL(blob),a=document.createElement("a");
  a.download=fixed?"point-table-"+S.size+".png":"point-table.png";a.href=u;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
  msg.textContent="Saved "+out.width+"×"+out.height+" px."+note+" If nothing downloaded, take a screenshot of the preview."}
 catch(e){fit();msg.textContent="Could not make the image"+(e&&e.message==="too large"?" (too large, choose a smaller size)":"")+". Try again or take a screenshot."}}
$("dl").onclick=()=>exportImg(false);$("cp").onclick=()=>exportImg(true);
if(!window.ClipboardItem)$("cp").hidden=true;
const PRESETS={
 classic:{font:"Bebas Neue",c_head:"#d6102a",c_tot:"#d6102a",c_bg:"#c4c4c6",c_row:"#1b1b1f",c_rank:"#26262c",c_txt:"#ffffff"},
 clean:{font:"Anton",c_head:"#1b1b22",c_tot:"#2b2a33",c_bg:"#eeeef3",c_row:"#ffffff",c_rank:"#6b6b78",c_txt:"#1b1b22"},
 tnr:{font:"Anton",c_head:"#ffd23f",c_tot:"#ffd23f",c_bg:"#1f74f0",c_row:"#1d5fd6",c_rank:"#ffd23f",c_txt:"#ffffff"},
 neon:{font:"Anton",c_head:"#22d3ee",c_tot:"#e879f9",c_bg:"#5b21b6",c_row:"#1a0b3b",c_rank:"#3b1a7a",c_txt:"#ffffff"},
 pm:{font:"Anton",c_head:"#1f8bf0",c_tot:"#ff5a1f",c_bg:"#f7cfd6",c_row:"#efe7d2",c_rank:"#52c3f5",c_txt:"#1b2a4a"},
 gf:{font:"Anton",c_head:"#d9a24b",c_tot:"#d9a24b",c_bg:"#2a1470",c_row:"#3b22a0",c_rank:"#6a40e0",c_txt:"#ffffff"},
 gold:{font:"Anton",c_head:"#facc15",c_tot:"#facc15",c_bg:"#3a2a05",c_row:"#16120a",c_rank:"#2e2410",c_txt:"#fff7da"},
 slot2:{font:"Anton",c_head:"#ffd400",c_tot:"#ffd400",c_bg:"#0f3d12",c_row:"#d9dccb",c_rank:"#111111",c_txt:"#f4f4ee"},
 slot:{font:"Anton",c_head:"#f7e27a",c_tot:"#5b21b6",c_bg:"#4c1d95",c_row:"#f1e8ff",c_rank:"#4c1d95",c_txt:"#e9ddff"},
 ice:{font:"Anton",c_head:"#7dd3fc",c_tot:"#e0f2fe",c_bg:"#1d6fd1",c_row:"#0c2a4d",c_rank:"#123c6e",c_txt:"#ffffff"},
 war:{font:"Anton",c_head:"#ffb000",c_tot:"#ffb000",c_bg:"#c2410c",c_row:"#2a1008",c_rank:"#5a210b",c_txt:"#ffffff"},
 summer:{font:"Oswald",c_head:"#f0b51c",c_tot:"#f6d9a0",c_bg:"#f7f0e0",c_row:"#1d2d1d",c_rank:"#3d5a2a",c_txt:"#ffffff"}};
function paperSvg(c){const j=k=>((k*37)%7)*0.12;let p=[],i;
 for(i=0;i<=40;i++)p.push(`${i*2.5},${j(i)}`);
 for(i=0;i<=40;i++)p.push(`${100-j(i+3)*0.9},${i*2.5}`);
 for(i=0;i<=40;i++)p.push(`${100-i*2.5},${100-j(i+5)}`);
 for(i=0;i<=40;i++)p.push(`${j(i+9)*0.9},${100-i*2.5}`);
 const pts=p.join(" ");
 return `<svg class="sm-pp" viewBox="-1 -1 102 103" preserveAspectRatio="none"><polygon points="${pts}" fill="rgba(0,0,0,.28)" transform="translate(.4,1)"/><polygon points="${pts}" fill="${c}"/></svg>`}
function summer(ts,f){
 const g=S.c_head,row=S.c_row,rk=S.c_rank,tot=S.c_tot,tx=S.c_txt;
 const RG="30px 26px minmax(0,1fr) 32px 30px 30px 38px";
 const n=Math.max(ts.length+Math.max(0,+S.slots||0),3);
 const it=[];for(let i=0;i<n;i++)it.push(ts[i]||null);
 const ini=t=>t&&tsrc(t)?tl(t):t&&t.n.trim()?esc(t.n.trim()[0].toUpperCase()):"";
 const v=(t,k)=>pad(t?t[k]:0);
 const card=(t,i)=>`<div class="sm-card"><div class="sm-ch" style="background:${g}"><span>#${i+1}</span><b>${t?esc(t.n):""}</b></div><div class="sm-cb" style="background:${row};color:${tx}"><div class="sm-cl">${ini(t)}</div><div class="sm-cs"><i>WIN</i><i>PP</i><i>KP</i><i>TP</i><b>${v(t,"win")}</b><b>${v(t,"place")}</b><b>${v(t,"kills")}</b><b style="color:${g}">${t?pad(t.tot):"00"}</b></div></div></div>`;
 const hdr=`<div class="sm-hd" style="grid-template-columns:${RG}"><div>Posn</div><div></div><div class="t">Team name</div><div>Win</div><div>PP</div><div>KP</div><div>TP</div></div>`;
 const rw=(t,k)=>`<div class="sm-r" style="grid-template-columns:${RG};background:${row};color:${tx}"><div class="sm-n" style="background:${rk}">${pad(k+1)}</div><div class="sm-lg">${ini(t)}</div><div class="t">${t?esc(t.n):""}</div><div>${v(t,"win")}</div><div>${v(t,"place")}</div><div>${v(t,"kills")}</div><div class="sm-t" style="background:${tot}">${t?pad(t.tot):"00"}</div></div>`;
 const rest=it.slice(3).map((t,j)=>({t,k:j+3})),h=Math.ceil(rest.length/2);
 const col=a=>hdr+a.map(o=>rw(o.t,o.k)).join("");
 const parts=(S.heading||"").trim().split(/\s+/),w1=parts.shift()||"",w2=parts.join(" ");
 const leaf=(l,t,w,r)=>`<div class="sm-lf" style="${l<400?`left:${l}px`:`right:${800-l-w}px`};top:${t}px;width:${w}px;height:84px;transform:rotate(${r}deg)"></div>`;
 $("poster").style.cssText=`background:linear-gradient(180deg,#4fb0e6 0%,#9fd8ef 42%,#e8dcb2 78%,#d6bb86 100%);color:${tx};font-family:${f}`;
 $("poster").innerHTML=`<div class="sm">
  ${leaf(-70,-20,270,32)}${leaf(-40,40,230,58)}${leaf(-60,120,200,75)}${leaf(600,-30,280,-30)}${leaf(640,50,220,-58)}${leaf(660,130,190,-78)}
  <div class="sm-wk">${esc(S.title)}</div>
  <img class="sm-logo" src="${S.logo||DLB}" alt="">
  <div class="sm-top">${esc(S.brand)}<small>PRESENTS</small></div>
  <div class="sm-h1" style="color:${g}">${esc(w1)}</div>
  ${w2?`<div class="sm-h2"><span>${esc(w2)}</span></div>`:""}
  <div class="sm-sub">${esc(S.sub||"")}</div>
  <div class="sm-paper">${paperSvg(S.c_bg)}
   <div class="sm-top3">${[0,1,2].map(i=>card(it[i],i)).join("")}</div>
   <div class="sm-cols2"><div>${col(rest.slice(0,h))}</div><div>${col(rest.slice(h))}</div></div>
  </div>
  <div class="sm-wood"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=40}
function war(ts,f){
 const g={war:["255,170,40","255,80,0","#1a0703"],neon:["168,85,247","34,211,238","#0a0420"],gold:["250,204,21","180,120,10","#0b0803"],ice:["56,189,248","99,102,241","#020b1c"]}[S.theme]||["255,170,40","255,80,0","#1a0703"];
 const ac=S.c_head,tot=S.c_tot,row=S.c_row,rk=S.c_rank,tx=S.c_txt,D="#1a0a02";
 const RG="28px 28px minmax(0,1fr) 32px 30px 32px 46px";
 let n=ts.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(ts[i]||null);
 const v=(t,k)=>pad(t?t[k]:0),ini=t=>t&&tsrc(t)?tl(t):t&&t.n.trim()?esc(t.n.trim()[0].toUpperCase()):"";
 const head=`<div class="wr-hd" style="grid-template-columns:${RG};background:${ac}"><div>#</div><div></div><div class="t">Team name</div><div>Win</div><div>Pos</div><div>Fin</div><div>Total</div></div>`;
 const rw=(t,k)=>{const h=t&&k<+S.hlN;return `<div class="wr-r" style="grid-template-columns:${RG};background:linear-gradient(90deg,${row},${row}dd);color:${tx}"><div class="wr-c" style="background:${h?S.hlC:rk};color:${h?D:tx}">${pad(k+1)}</div><div><div class="wr-i">${ini(t)}</div></div><div class="t">${t?esc(t.n):""}</div><div>${v(t,"win")}</div><div>${v(t,"place")}</div><div>${v(t,"kills")}</div><div class="wr-c" style="background:${tot};color:${D}">${t?pad(t.tot):"00"}</div></div>`};
 const h=n/2,col=(a,o)=>`<div class="wr-col" style="border-color:${ac};box-shadow:0 0 16px rgba(${g[0]},.45)">${head}${a.map((t,j)=>rw(t,o+j)).join("")}</div>`;
 const ini2=(S.brand||"").trim().split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase();
 const parts=(S.heading||"").trim().split(/\s+/),w1=parts.shift()||"",w2=parts.join(" ");
 $("poster").style.cssText=`background:radial-gradient(ellipse at 50% -8%,rgba(${g[0]},.9),transparent 58%),radial-gradient(circle at 92% 45%,rgba(${g[1]},.3),transparent 40%),linear-gradient(180deg,${S.c_bg} 0%,${g[2]} 100%);color:${tx};font-family:'Oswald',system-ui,sans-serif`;
 $("poster").innerHTML=`<div class="wr">
  <div class="wr-fl" style="top:150px;background:rgba(${g[0]},.13)"></div><div class="wr-fl" style="top:430px;height:40px;background:rgba(${g[0]},.1)"></div>
  <div class="wr-top"><div class="wr-lg"><img src="${S.logo||DLW}" alt=""></div><div class="wr-pill">${esc(S.brand)} presents</div><div style="width:74px"></div></div>
  ${S.title?`<div class="wr-tag" style="background:${ac}"><span style="display:inline-block;transform:skewX(8deg)">${esc(S.title)}</span></div>`:""}
  <div class="wr-h" style="font-size:${S.heading.length>16?56:S.heading.length>11?70:88}px;font-family:'${S.font}','Anton',Impact,sans-serif"><span style="color:${ac}">${esc(w1)}</span>${w2?" "+esc(w2):""}</div>
  ${S.sub?`<div class="wr-sub">${esc(S.sub)}</div>`:'<div style="height:20px"></div>'}
  <div class="wr-cols"><div>${col(it.slice(0,h),0)}</div><div>${col(it.slice(h),h)}</div></div>
  ${S.foot||S.foot2?`<div class="wr-ft" style="background:${ac}"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=30}
const CT0={mode:"table",cols:2,style:"bar",bg1:"#1a1a2e",bg2:"#4a1d96",ang:160,bgImg:"",dark:30,head:"#ffd23f",hfont:"Anton",ital:1,row:"#ffffff",rowTx:"#1a1a2e",acc:"#ffd23f",accTx:"#1a1a2e",tot:"#ff4d6d",totTx:"#ffffff",txt:"#ffffff",rad:8};
const CTC=["bg1","bg2","head","row","rowTx","acc","accTx","tot","totTx","txt"];
function ctClean(c){c=Object.assign({},CT0,c&&typeof c==="object"?c:{});const o={};
 CTC.forEach(k=>o[k]=/^#[0-9a-f]{6}$/i.test(c[k])?c[k]:CT0[k]);
 o.mode=c.mode==="slots"?"slots":"table";o.cols=+c.cols===1?1:2;o.style=["bar","pill","glass","outline"].includes(c.style)?c.style:"bar";
 o.ang=Math.max(0,Math.min(360,+c.ang||0));o.dark=Math.max(0,Math.min(90,+c.dark||0));o.rad=Math.max(0,Math.min(30,+c.rad||0));
 o.hfont=["Anton","Bebas Neue","Oswald","Teko"].includes(c.hfont)?c.hfont:"Anton";o.ital=c.ital?1:0;
 o.bgImg=/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(c.bgImg||"")?c.bgImg:"";return o}
function custom(ts,f){
 const c=ctClean(S.ct),sl=c.mode==="slots",two=c.cols===2;
 const list=sl?S.teams.slice():ts;
 let n=list.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(two&&n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(list[i]||null);
 const cd=[["mp","MP"],["win","Win"],["place","Place"],["kills","Kills"]].filter(x=>S["s_"+x[0]]);
 const grid=sl?"52px minmax(0,1fr)":`46px minmax(0,1fr) ${cd.map(()=>"46px").join(" ")} 60px`;
 const gl=c.style==="glass",ol=c.style==="outline";
 const rb=gl?"rgba(255,255,255,.16)":ol?"transparent":c.row,tx=gl||ol?c.txt:c.rowTx,rr=c.style==="pill"?999:c.rad;
 const bd=gl?"border:1px solid rgba(255,255,255,.4);":ol?`border:2px solid ${c.acc};box-shadow:none;`:"";
 const st=+S.slotStart||0;
 const hd=sl?`<div class="ct-hd" style="grid-template-columns:${grid};color:${c.txt}"><div>Slot</div><div class="t">Team name</div></div>`:`<div class="ct-hd" style="grid-template-columns:${grid};color:${c.txt}"><div>#</div><div class="t">Team</div>${cd.map(x=>`<div>${x[1]}</div>`).join("")}<div>Total</div></div>`;
 const rw=(t,k)=>{const h=!sl&&t&&k<+S.hlN;
  return `<div class="ct-r" style="grid-template-columns:${grid};background:${rb};color:${tx};border-radius:${rr}px;${bd}"><div style="background:${h?S.hlC:c.acc};color:${h?"#111":c.accTx}">${pad(k+(sl?st:1))}</div><div class="t"><span>${tli(t)}${t?esc(t.n):""}</span></div>${sl?"":cd.map(x=>`<div>${t?pad(t[x[0]]):""}</div>`).join("")+`<div style="background:${c.tot};color:${c.totTx}">${t?pad(t.tot):""}</div>`}</div>`};
 const per=two?n/2:n,col=(a,o)=>`<div>${hd}${a.map((t,j)=>rw(t,o+j)).join("")}</div>`;
 const hl=(S.heading||"").length,hs=hl>22?56:hl>16?70:hl>11?86:108;
 const bgc=c.bgImg?`linear-gradient(rgba(0,0,0,${c.dark/100}),rgba(0,0,0,${c.dark/100})),url(${c.bgImg}) center/cover no-repeat,${c.bg1}`:`linear-gradient(${c.ang}deg,${c.bg1},${c.bg2})`;
 $("poster").style.cssText=`background:${bgc};color:${c.txt};font-family:'Teko','Oswald',sans-serif`;
 $("poster").innerHTML=`<div class="ct">
  <div class="ct-top"><img src="${S.logo||DLW}" alt=""><span class="ct-br">${esc(S.brand)}</span></div>
  ${S.title?`<div class="ct-ti">${esc(S.title)}</div>`:""}
  <div class="ct-h${c.ital?" i":""}" style="font-size:${hs}px;color:${c.head};font-family:'${c.hfont}','Anton',Impact,sans-serif"><span>${esc(S.heading)}</span></div>
  ${S.sub?`<div class="ct-sub">${esc(S.sub)}</div>`:'<div style="height:16px"></div>'}
  <div class="ct-cols" style="grid-template-columns:${two?"minmax(0,1fr) minmax(0,1fr)":"minmax(0,1fr)"}">${two?col(it.slice(0,per),0)+col(it.slice(per),per):col(it,0)}</div>
  ${S.foot||S.foot2?`<div class="ct-ft"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(per,1);$("poster").dataset.cap=30;$("poster").dataset.w=two?(sl?"800":"960"):"720"}
function pm(ts,f){
 const hd=S.c_head,og=S.c_tot,bg=S.c_bg,row=S.c_row,rk=S.c_rank,tx=S.c_txt;
 let n=ts.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(ts[i]||null);
 const h=n/2,N=x=>x==null?"":String(fmt1(x)),top=it[0];
 const medal=[["linear-gradient(90deg,#ffd978,#f7e3a8 70%,#fff0c4)","#d98a00"],["linear-gradient(90deg,#b4b9c2,#d9dce1)","#6b7380"],["linear-gradient(90deg,#f09a5a,#f8cfa8)","#b24d12"]];
 const blue=`linear-gradient(180deg,#46b0ff,${hd})`;
 const head=`<div class="pm-hd" style="background:${blue}"><div style="width:56px">Rank</div><div style="flex:1">Team</div><div class="pm-c a" style="font-size:13px">WWCD</div><div class="pm-c m" style="font-size:12px">Matches</div><div class="pm-c b" style="font-size:12px;line-height:.85">Place<br>pts</div><div class="pm-c c" style="font-size:13px">Elims</div><div class="pm-c d" style="font-size:13px">Total</div></div>`;
 const r=(t,k)=>{const m=k<3?medal[k]:null;
  return `<div class="pm-r" style="background:${m?m[0]:row};color:${tx}"><div class="pm-rk" style="background:${m?"transparent":rk};${m?`color:${m[1]};text-shadow:0 1px 0 rgba(255,255,255,.6)`:""}">#${k+1}</div><div class="pm-tm">${t?tl(t):""}<span style="font-size:${t&&t.n.length>18?16:t&&t.n.length>14?19:t&&t.n.length>10?23:26}px">${t?esc(t.n):""}</span></div><div class="pm-c a">${t?N(t.win):""}</div><div class="pm-c m">${t?N(t.mp):""}</div><div class="pm-c b">${t?N(t.place):""}</div><div class="pm-c c">${t?N(t.kills):""}</div><div class="pm-c d">${t?N(t.tot):""}</div></div>`};
 const col=(a,o)=>`<div>${head}${a.map((t,j)=>r(t,o+j)).join("")}</div>`;
 const tp=(S.title||"").split("/"),t1=tp.shift().trim(),t2=tp.join("/").trim();
 const pls=String(S.players||"").split(",").map(x=>x.trim()).filter(Boolean).slice(0,5);
 const hl=(S.heading||"").length,hs=hl>24?58:hl>18?70:hl>13?84:104;
 const card=(l,v)=>`<div><small>${l}</small><b>${v}</b></div>`;
 $("poster").style.cssText=`background:radial-gradient(ellipse at 0% 6%,rgba(120,200,255,.75),transparent 28%),radial-gradient(ellipse at 100% 6%,rgba(120,200,255,.75),transparent 28%),radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.95),transparent 42%),linear-gradient(180deg,${bg} 0%,#fdebe8 52%,#e8f2fb 100%);color:${tx};font-family:'Teko','Oswald',sans-serif`;
 $("poster").innerHTML=`<div class="pm">
  <div class="pm-top"><img src="${S.logo||DLB}" alt="">${S.logo2?`<img src="${S.logo2}" alt="">`:'<div style="width:60px"></div>'}</div>
  ${t1||t2?`<div class="pm-ev">${t1?`<div class="a" style="color:${og}"><span>${esc(t1)}</span></div>`:""}${t2?`<div class="b" style="background:${og}"><span>${esc(t2)}</span></div>`:""}</div>`:'<div style="height:30px"></div>'}
  <div class="pm-h" style="font-size:${hs}px;color:${og};font-family:'${S.font}','Anton',Impact,sans-serif"><span>${esc(S.heading)}</span></div>
  <div class="pm-hero">
   <div class="pm-pan" style="background:linear-gradient(135deg,#ff8a2a,${og} 55%,#e63a1a)"></div>
   ${S.hero?`<img class="pm-ph" src="${S.hero}" alt="">`:""}
   <div class="pm-bd" style="background:${rk}">#1</div>
   ${S.smash?`<div class="pm-sm" style="background:${hd}"><span>${esc(S.smash)}</span></div>`:""}
   ${pls.length?`<div class="pm-pl">${pls.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}
   <div class="pm-rt"><div class="pm-cs">${card("Place pts.",top?N(top.place):"0")}${card("Elims",top?N(top.kills):"0")}${card("Total pts.",top?N(top.tot):"0")}</div>
    <div class="pm-tg"><div class="t" style="background:${rk}">${top?tl(top):""}<span>${top?esc(top.n):""}</span></div><div class="w"><span>WWCD</span><b style="color:${hd}">${top?N(top.win):"0"}</b></div></div></div>
  </div>
  <div class="pm-cols">${col(it.slice(0,h),0)}${col(it.slice(h),h)}</div>
  ${S.banner?`<div class="pm-bn" style="background:${blue}">${esc(S.banner)}</div>`:""}
  ${S.foot||S.foot2?`<div class="pm-ft"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=28;$("poster").dataset.w="960"}
function gf(ts,f){
 const gold=S.c_head,bg=S.c_bg,row=S.c_row,rk=S.c_rank,tot=S.c_tot,tx=S.c_txt;
 let n=ts.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(ts[i]||null);
 const h=n/2,N=x=>x==null?"":String(fmt1(x)),top=it[0];
 const gl=`linear-gradient(180deg,rgba(255,255,255,.25),rgba(0,0,0,.1)),${gold}`;
 const pan=`linear-gradient(90deg,${rk},${row})`;
 const hd=`<div class="g3-hd" style="border-color:${gold};background:${pan}"><div style="width:38px">Rank</div><div style="flex:1">Teams</div><div class="g3-c a" style="font-size:13px">WWCD</div><div class="g3-c b" style="font-size:13px;line-height:.85">Place<br>pts.</div><div class="g3-c c" style="font-size:13px">Elims</div><div class="g3-c d" style="font-size:13px">Total</div></div>`;
 const fs=t=>{const L=t&&t.n?t.n.length:0;return L>18?14:L>14?16:L>11?19:L>8?22:26};
 const r=(t,k)=>`<div class="g3-r" style="border-color:${gold};background:${pan}"><div class="g3-rk" style="background:${rk};color:${tx}">#${k+1}</div><div class="g3-lg">${t?tl(t):""}</div><div class="g3-nm" style="background:${gl}"><span style="font-size:${fs(t)}px">${t?esc(t.n):""}</span></div><div class="g3-c a">${t?N(t.win):""}</div><div class="g3-c b">${t?N(t.place):""}</div><div class="g3-c c">${t?N(t.kills):""}</div><div class="g3-c d">${t?N(t.tot):""}</div></div>`;
 const col=(a,o)=>`<div>${hd}${a.map((t,j)=>r(t,o+j)).join("")}</div>`;
 const chip=(lab,val,gd)=>`<div><b>${val}</b><i style="${gd?`background:${gold};color:#2a1a05;border-color:${gold}`:`background:${row}`}">${lab}</i></div>`;
 const hero=`<div class="g3-hero" style="border-color:${gold};background:radial-gradient(circle at 25% 60%,rgba(255,255,255,.25),transparent 55%),linear-gradient(100deg,${rk},${row} 60%,${bg})">
  <div class="g3-ph">${S.hero?`<img src="${S.hero}" alt="">`:""}</div>
  <div class="g3-st"><div class="g3-ss">${chip("WWCD",top?N(top.win):"0")}${chip("Place pts",top?N(top.place):"0")}${chip("Elims",top?N(top.kills):"0")}${chip("Total point",top?N(top.tot):"0",1)}</div>
   <div class="g3-hr"><em>#1</em><div class="g3-tag" style="background:${gl}">${top?tl(top):""}<span>${top?esc(top.n):""}</span></div></div></div></div>`;
 const hs=(S.heading||"").length>14?72:(S.heading||"").length>10?96:118;
 $("poster").style.cssText=`background:radial-gradient(ellipse at 50% 2%,rgba(160,120,255,.55),transparent 55%),radial-gradient(ellipse at 50% 100%,rgba(150,110,255,.5),transparent 50%),linear-gradient(180deg,${bg} 0%,#170a45 100%);color:${tx};font-family:'Teko','Oswald',sans-serif`;
 $("poster").innerHTML=`<div class="g3">
  <div class="g3-sw" style="left:-140px;top:270px;width:460px;height:26px;background:linear-gradient(90deg,transparent,#fff);transform:rotate(-24deg);opacity:.9"></div>
  <div class="g3-sw" style="right:-120px;top:330px;width:340px;height:44px;background:linear-gradient(270deg,transparent,${gold});transform:rotate(-58deg);opacity:.7"></div>
  <div class="g3-top"><img src="${S.logo||DLW}" alt="">
   <div class="g3-ev">${S.brand?`<small>${esc(S.brand)}</small>`:""}${S.title?`<b>${esc(S.title)}</b>`:""}</div>
   ${S.logo2?`<img src="${S.logo2}" alt="">`:'<div style="width:78px"></div>'}</div>
  <div class="g3-h" style="font-size:${hs}px;font-family:'${S.font}','Anton',Impact,sans-serif"><span>${esc(S.heading)}</span></div>
  ${S.sub?`<div class="g3-sub" style="color:${gold}"><span>${esc(S.sub)}</span></div>`:'<div style="height:18px"></div>'}
  ${hero}
  <div class="g3-cols">${col(it.slice(0,h),0)}${col(it.slice(h),h)}</div>
  ${S.foot||S.foot2?`<div class="g3-ft"><span class="fl">${esc(S.foot)}</span><span class="fr">${esc(S.foot2||"")}</span></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=28;$("poster").dataset.w="900"}
const fmt1=n=>Number.isInteger(+n)?+n:Math.round(+n*10)/10;
function slot2(f){
 const ac=S.c_head,bn=S.c_tot,bg=S.c_bg,row=S.c_row,nm=S.c_rank,tx=S.c_txt;
 let n=S.teams.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(S.teams[i]||null);
 const h=n/2,hl=(S.heading||"").trim(),hs=hl.length>14?62:hl.length>10?84:112;
 const bar=`linear-gradient(105deg,rgba(255,255,255,.6) 0%,rgba(255,255,255,.12) 55%,rgba(0,0,0,.18) 100%),${row}`;
 const hd=`<div class="s2-hd"><div class="s2-k" style="background:${ac}"><span>Slot</span></div><div class="s2-b" style="background:${bar};color:${nm}"><span>Team name</span></div></div>`;
 const r=(t,k)=>{const L=t&&t.n?t.n.length:0,fs=L>30?20:L>25?23:L>20?26:30;
  return `<div class="s2-r" style="border-bottom:2px solid ${ac}"><div class="s2-k" style="background:${ac}"><span>${pad(k+(+S.slotStart||0))}</span></div><div class="s2-b" style="background:${bar};color:${nm}"><span style="font-size:${fs}px">${t?esc(t.n):""}</span></div></div>`};
 const col=(a,o)=>`<div>${hd}${a.map((t,j)=>r(t,o+j)).join("")}</div>`;
 const gl=`linear-gradient(105deg,rgba(255,255,255,.6),rgba(255,255,255,.12) 60%,rgba(0,0,0,.18)),${row}`;
 const info=S.info1||S.info2||S.info3?`<div class="s2-info"><div style="background:${gl}"><span>${esc(S.info1)}</span></div><div class="mid" style="background:linear-gradient(180deg,#fff,#dbe8f7)"><span>${esc(S.info2)}</span></div><div style="background:${gl}"><span>${esc(S.info3)}</span></div></div>`:"";
 $("poster").style.cssText=`background:radial-gradient(circle at 50% 14%,rgba(110,230,90,.65),transparent 38%),radial-gradient(ellipse at 15% 55%,rgba(60,170,60,.45),transparent 45%),radial-gradient(ellipse at 90% 60%,rgba(60,170,60,.4),transparent 45%),linear-gradient(180deg,${bg} 0%,#041a06 100%);color:${tx};font-family:'Teko','Oswald',sans-serif`;
 $("poster").innerHTML=`<div class="s2"><div class="s2-in">
  <div class="s2-top"><img class="s2-lg" src="${S.logo||DLW}" alt=""><div class="s2-ev" style="color:${ac}">${esc(S.title)}</div></div>
  <div class="s2-h" style="font-size:${hs}px;font-family:'${S.font}','Anton',Impact,sans-serif"><span>${esc(S.heading)}</span></div>
  ${S.sub?`<div class="s2-tag"><div style="background:${ac}"><span>${esc(S.sub)}</span></div></div>`:'<div style="height:22px"></div>'}
  <div class="s2-cols">${col(it.slice(0,h),0)}${col(it.slice(h),h)}</div>
  ${info}
  ${S.banner?`<div class="s2-bn" style="background:${bn}">${esc(S.banner)}</div>`:""}
 </div>${S.foot||S.foot2?`<div class="s2-bar" style="border-color:${ac}"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>`:""}</div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=30}
function slot(f){
 const gold=S.c_head,kb=S.c_tot,bg=S.c_bg,row=S.c_row,nm=S.c_rank,tx=S.c_txt;
 let n=S.teams.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(S.teams[i]||null);
 const h=n/2;
 const hl=(S.heading||"").trim(),hs=hl.length>12?54:hl.length>8?74:96;
 const r=(t,k,rv)=>{const L=t&&t.n?t.n.length:0,fs=L>26?13:L>22?15:L>18?17:20;
  return `<div class="sl-r${rv?" rv":""}" style="background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,0) 55%),${row}"><div class="sl-k" style="background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(0,0,0,.2)),${kb}">${pad(k+(+S.slotStart||0))}</div><div class="sl-n" style="color:${nm};font-size:${fs}px">${t?esc(t.n):""}</div></div>`};
 const ch=rv=>`<div class="sl-ch${rv?" rv":""}"><span class="k">Slot</span><span class="n">Team name</span></div>`;
 const col=(a,o,rv)=>`<div>${ch(rv)}${a.map((t,j)=>r(t,o+j,rv)).join("")}</div>`;
 $("poster").style.cssText=`background:radial-gradient(ellipse at 18% 8%,rgba(205,175,255,.6),transparent 45%),radial-gradient(ellipse at 88% 28%,rgba(150,100,255,.5),transparent 50%),radial-gradient(ellipse at 35% 88%,rgba(175,135,255,.45),transparent 50%),linear-gradient(160deg,${bg},#1a0a46);color:${tx};font-family:'Oswald',system-ui,sans-serif`;
 $("poster").innerHTML=`<div class="sl">
  <div class="sl-hd"><img class="sl-lg" src="${S.logo||DLW}" alt="">${S.title?`<div class="sl-ti">${esc(S.title)}</div>`:""}
   <div class="sl-h" style="font-size:${hs}px;color:${gold};font-family:'${S.font}','Anton',Impact,sans-serif;text-shadow:0 4px 0 rgba(0,0,0,.35),0 0 22px rgba(255,225,120,.45)">${esc(S.heading)}</div></div>
  ${S.sub?`<div class="sl-pill">${esc(S.sub)}</div>`:'<div style="height:24px"></div>'}
  <div class="sl-cols">${col(it.slice(0,h),0,false)}${col(it.slice(h),h,true)}</div>
  ${S.foot||S.foot2?`<div class="sl-ft"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=30}
function tnr(ts,f){
 const ac=S.c_head,tot=S.c_tot,row=S.c_row,rk=S.c_rank,tx=S.c_txt,D="#0a2a66";
 let n=ts.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(ts[i]||null);
 const v=(t,k)=>pad(t?t[k]:0);
 const head=`<div class="tn-hd"><div class="tn-k" style="background:${ac}"><span>Slot</span></div><div class="tn-b" style="background:${ac}"><div class="in"><span class="tn-n" style="font-size:12px">Team name</span><span class="tn-s">W</span><span class="tn-s">P</span><span class="tn-s">F</span><span class="tn-s o" style="font-size:12px;font-family:inherit">Tot</span></div></div></div>`;
 const rw=(t,k)=>{const h=t&&k<+S.hlN;return `<div class="tn-r"><div class="tn-k" style="background:${h?S.hlC:rk};color:${D}"><span>${pad(k+1)}</span></div><div class="tn-b" style="background:linear-gradient(90deg,${row},#2b8cf2);color:${tx}"><div class="in"><span class="tn-n" style="font-size:${t&&t.n.length>30?14:t&&t.n.length>24?16:t&&t.n.length>20?18:20}px">${tli(t)}${t?esc(t.n):""}</span><span class="tn-s">${t?v(t,"win"):""}</span><span class="tn-s">${t?v(t,"place"):""}</span><span class="tn-s">${t?v(t,"kills"):""}</span><span class="tn-s o" style="color:${tot}">${t?pad(t.tot):""}</span></div></div></div>`};
 const h=n/2,col=(a,o)=>`<div>${head}${a.map((t,j)=>rw(t,o+j)).join("")}</div>`;
 $("poster").style.cssText=`background:radial-gradient(ellipse at 50% -5%,rgba(120,200,255,.75),transparent 55%),radial-gradient(circle at 100% 60%,rgba(0,40,140,.55),transparent 50%),linear-gradient(180deg,${S.c_bg} 0%,#0b2a7a 70%,#06173f 100%);color:${tx};font-family:'Oswald',system-ui,sans-serif`;
 $("poster").innerHTML=`<div class="tn">
  <div class="tn-top"><div class="tn-lg"><img src="${S.logo||DLW}" alt=""></div><div>${esc(S.brand)}</div><div style="width:60px"></div></div>
  <div class="tn-t" style="font-size:${S.title.length>26?42:S.title.length>18?50:56}px;font-family:'${S.font}','Anton',Impact,sans-serif">${esc(S.title)}</div>
  ${S.heading?`<div class="tn-h" style="background:linear-gradient(90deg,#1a49c8,#2f86ee);color:${ac}">${esc(S.heading)}</div>`:""}
  <div class="tn-cols">${col(it.slice(0,h),0)}${col(it.slice(h),h)}</div>
  ${S.sub?`<div class="tn-bn" style="background:linear-gradient(90deg,${ac},#ffb300,${ac})"><span>${esc(S.sub)}</span></div>`:""}
  ${S.foot||S.foot2?`<div class="tn-ft"><span>${esc(S.foot)}</span><span>${esc(S.foot2||"")}</span></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=30;$("poster").dataset.w="1000"}
function clean(ts,f){
 const hd=S.c_head,row=S.c_row,rk=S.c_rank,tot=S.c_tot,tx=S.c_txt;
 const RG="26px minmax(0,1fr) 32px 28px 32px 28px 38px";
 let n=ts.length+Math.max(0,+S.slots||0);n=Math.max(n,2);if(n%2)n++;
 const it=[];for(let i=0;i<n;i++)it.push(ts[i]||null);
 const v=(t,k)=>pad(t?t[k]:0);
 const head=`<div class="cl-hd" style="grid-template-columns:${RG};color:${tx}"><div>#</div><div class="t">Team name</div><div>Win</div><div>MP</div><div>PP</div><div>KP</div><div>TT</div></div>`;
 const rw=(t,k)=>`<div class="cl-r" style="grid-template-columns:${RG};background:${row};color:${tx};${t&&k<+S.hlN?`box-shadow:inset 5px 0 0 ${S.hlC},0 3px 8px rgba(0,0,0,.09)`:""}"><div style="color:${t&&k<+S.hlN?tx:rk}">${pad(k+1)}</div><div class="t">${tli(t)}${t?esc(t.n):""}</div><div>${v(t,"win")}</div><div>${v(t,"mp")}</div><div>${v(t,"place")}</div><div>${v(t,"kills")}</div><div class="cl-t" style="background:${tot}">${t?pad(t.tot):"00"}</div></div>`;
 const h=n/2;
 const col=(a,o)=>head+a.map((t,j)=>rw(t,o+j)).join("");
 const ini=(S.brand||"").trim().split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase();
 $("poster").style.cssText=`background:radial-gradient(circle at 85% 6%,rgba(255,255,255,.95),transparent 34%),radial-gradient(circle at 8% 62%,rgba(255,255,255,.8),transparent 40%),${S.c_bg};color:${tx};font-family:'Montserrat',system-ui,sans-serif`;
 $("poster").innerHTML=`<div class="cl">
  <div class="cl-bl" style="left:470px;top:-30px;width:330px;height:150px;transform:rotate(-24deg)"></div>
  <div class="cl-bl" style="left:-80px;top:560px;width:300px;height:130px;transform:rotate(-30deg)"></div>
  <div class="cl-top"><div class="cl-logo"><img src="${S.logo||DLW}" alt=""></div><div class="cl-wk">${esc(S.foot2||"")}</div></div>
  <div class="cl-org">${esc(S.brand)}</div>
  <div class="cl-h" style="font-family:'${S.font}','Anton',Impact,sans-serif;color:${hd}">${esc(S.heading)}</div>
  <div class="cl-pill">${esc(S.sub||"Standings table")}</div>
  <div class="cl-cols"><div>${col(it.slice(0,h),0)}</div><div>${col(it.slice(h),h)}</div></div>
  ${S.foot?`<div class="cl-by">BY<b>${esc(S.foot)}</b></div>`:""}
 </div>`;
 $("poster").dataset.rows=Math.max(h,1);$("poster").dataset.cap=28}
const STYLE_KEYS=["font","c_head","c_tot","c_bg","c_row","c_rank","c_txt"];
$("theme").addEventListener("input",e=>{
 /* Teams, texts and logo are shared by every theme. Only each theme's own look (font and colors) is remembered per theme. */
 const old=S.theme,next=e.target.value;
 if(!S.styles)S.styles={};
 S.styles[old]={};STYLE_KEYS.forEach(k=>S.styles[old][k]=S[k]);
 S.theme=next;
 if(next==="pm"){if(S.heading==="Overall standings")S.heading="Overall rankings day 3";if(S.title==="Daily scrims")S.title="2026 PMGC / Grand Finals"}
 if(next==="gf"){if(S.heading==="Overall standings")S.heading="Grand Finals";if(S.sub==="Leaderboard")S.sub="Overall ranking"}
 if(next==="slot2"){if(S.heading==="Overall standings")S.heading="Semi final";if(S.sub==="Leaderboard")S.sub="Group B"}
 if(next==="slot"){if(S.heading==="Overall standings")S.heading="Scrims";if(S.title==="Daily scrims")S.title="Daily";if(S.sub==="Leaderboard")S.sub="Slot list"}
 Object.assign(S,S.styles[next]||PRESETS[next]||{});
 init()});
function init(){if(!$("theme").querySelector(`option[value="${S.theme}"]`))S.theme="classic";$("theme").value=S.theme;txt.forEach(k=>$(k).value=S[k]);chk.forEach(k=>$(k).checked=!!S[k]);teamList();if(window.ctSync)ctSync();render()}
function armed(btn,label,fn){
 if(btn.dataset.arm){delete btn.dataset.arm;btn.textContent=label;fn();return}
 btn.dataset.arm="1";btn.textContent="Click again to confirm";
 setTimeout(()=>{if(btn.dataset.arm){delete btn.dataset.arm;btn.textContent=label}},3000)}
$("clrPts").onclick=e=>armed(e.target,"Clear points",()=>{S.teams.forEach(t=>{t.mp=t.win=t.place=t.kills=0;t.ms={}});teamList();render()});
$("clrAll").onclick=e=>armed(e.target,"Remove all teams",()=>{S.teams=[];teamList();render()});

function parseSlots(t){
 const L=String(t||"").normalize("NFKC").split(/\r?\n/).map(x=>x.replace(/^[^\p{L}\p{N}#]+/u,"").trim()).filter(Boolean);
 const lead=/^(?:slot\s*)?#?\d{1,3}\s*(?:[.):\-\u2013\u2014|,\t]+\s*|\s+)/i;
 const hd=/^(?:(?:slot(?:\s*no\.?)?|sl\.?|no\.?|#)[\s,|\t-]*)?(?:team(?:\s*name)?s?|slot\s*list|logo)\s*$/i;
 const rows=L.filter(x=>!hd.test(x));
 const numbered=rows.length&&rows.filter(x=>lead.test(x)).length/rows.length>=.6;
 const out=[];
 rows.forEach(x=>{let n=numbered?x.replace(lead,""):x;
  n=n.split(/\t|,\s*\d/)[0];
  n=n.replace(/^[^\p{L}\p{N}]+/u,"").replace(/\s+/g," ").replace(/[\s|\u2014\u2013-]+$/,"").trim();
  if(n&&!/^\d+$/.test(n)&&n.length<=40)out.push(n)});
 return out}
function slotMsg(m){$("slotMsg").textContent=m}
function applySlots(names){
 if(!names.length){slotMsg("No team names found. Check the list and try again.");return}
 const nt=names.map(n=>({n,mp:0,win:0,place:0,kills:0}));
 S.teams=$("slotRep").checked?nt:S.teams.concat(nt);teamList();render();
 slotMsg("Added "+names.length+" teams. Check the list, then edit any name that looks wrong.")}
async function readSlotImage(file){
 slotMsg("Reading the image…");
 try{
  const sample=window.claude&&claude.use?await claude.use("sample"):null;
  if(!sample){slotMsg("Reading images isn't available here. Paste the team names as text instead.");return[]}
  const r=await sample.json("This image is an esports slot list. Extract every team name in slot order. Ignore headings, logos, scores and footers. Return only a JSON array of strings with the team names, nothing else.",{images:[file],cache:false});
  return(Array.isArray(r)?r:[]).map(x=>String(x&&typeof x==="object"?(x.name||x.team||""):x).trim()).filter(Boolean)
 }catch(e){slotMsg(e&&e.code==="not_granted"?"Permission was declined. Paste the team names as text instead.":"Could not read that image. Try a clearer screenshot or paste the text.");return[]}}
async function autoSlots(){
 const f=$("slotFile").files[0];let names=[];
 if(f&&f.type.startsWith("image/"))names=await readSlotImage(f);
 else{let t=$("slotTxt").value;if(f)t=await f.text();names=parseSlots(t)}
 if(names.length||!f)applySlots(names)}
$("slotBtn").onclick=autoSlots;
$("slotFile").onchange=()=>{if($("slotFile").files[0])autoSlots()};
$("bulkAdd").onclick=()=>{
 const num=x=>Math.max(0,+x||0);let added=0;
 $("bulk").value.split(/\r?\n/).forEach(line=>{
  const p=line.split(/[,\t]/).map(x=>x.trim());if(!p[0])return;
  S.teams.push({n:p[0],mp:num(p[1]),win:num(p[2]),place:num(p[3]),kills:num(p[4])});added++});
 if(added){$("bulk").value="";teamList();render()}};
function dlBlob(name,type,content){const a=document.createElement("a");const u=URL.createObjectURL(new Blob([content],{type}));
 a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$("expJson").onclick=()=>{dlBlob("point-table-backup.json","application/json",JSON.stringify(S));$("msg").textContent="Backup saved."};
$("impBtn").onclick=()=>$("impFile").click();
$("impFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=="object"||!Array.isArray(d.teams))throw 0;
  const n=Object.assign(JSON.parse(JSON.stringify(SAMPLE)),d);
  n.teams=d.teams.map(t=>({n:String(t.n||""),mp:+t.mp||0,win:+t.win||0,place:+t.place||0,kills:+t.kills||0,ms:(t.ms&&typeof t.ms==="object")?t.ms:{},logo:typeof t.logo==="string"&&t.logo.startsWith("data:image/")?t.logo:""}));
  if(!n.styles||typeof n.styles!=="object")n.styles={};
  S=n;init();$("msg").textContent="Backup loaded."}
  catch(x){$("msg").textContent="That file is not a valid backup."}
  e.target.value=""};r.readAsText(f)});
$("expCsv").onclick=()=>{
 const q=v=>{v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
 const rows=[["Rank","Team","MP","Win","Place","Kills","Total"]].concat(computed().map((t,i)=>[i+1,t.n,t.mp,t.win,t.place,t.kills,t.tot]));
 dlBlob("point-table.csv","text/csv",rows.map((r,ri)=>r.map((v,j)=>j===1&&ri>0?q(v):v).join(",")).join("\r\n"));$("msg").textContent="CSV saved."};
addEventListener("resize",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{render()});
function matchList(){const n=MN();$("mpanel").style.display=n?"":"none";if(!n){$("mrows").innerHTML="";return}
 const cur=Math.min(+$("mpick").value||0,n-1);
 $("mpick").innerHTML=Array.from({length:n},(_,i)=>`<option value="${i}"${i===cur?" selected":""}>Match ${i+1}</option>`).join("");
 $("mrows").innerHTML='<div class="trow thead m"><span>Team</span><span>Rank</span><span>Kills</span></div>'+S.teams.map((t,j)=>{const e=(t.ms&&t.ms[cur])||[];
  return `<div class="trow m"><span class="mn">${esc(t.n||"Team "+(j+1))}</span><input type="number" min="0" value="${e[0]||""}" data-j="${j}" data-c="0" aria-label="Rank"><input type="number" min="0" value="${e[1]||""}" data-j="${j}" data-c="1" aria-label="Kills"></div>`}).join("")}
function teamNums(){$("teams").querySelectorAll("input[data-k]").forEach(el=>{const k=el.dataset.k;if(k!=="n"&&S.teams[el.dataset.i])el.value=derive(S.teams[el.dataset.i])[k]})}
$("mpick").onchange=matchList;
$("mrows").addEventListener("input",e=>{const j=e.target.dataset.j;if(j==null||!S.teams[j])return;const m=+$("mpick").value||0,t=S.teams[j];
 t.ms=t.ms||{};const v=t.ms[m]||[0,0];v[+e.target.dataset.c]=Math.max(0,+e.target.value||0);t.ms[m]=v;teamNums();render()});
$("teams").addEventListener("input",e=>{if(e.target.dataset.k==="n"&&MN())matchList()});
["matches","ptab"].forEach(k=>$(k).addEventListener("input",()=>{teamList();render()}));
function tourMap(){try{return JSON.parse(localStorage.getItem("ptm2_t")||"{}")||{}}catch(e){return{}}}
function tourSel(keep){const m=tourMap(),ks=Object.keys(m);$("tsel").innerHTML=ks.map(k=>`<option>${esc(k)}</option>`).join("")||'<option value="">No saved tournaments</option>';if(keep&&m[keep])$("tsel").value=keep}
$("tSave").onclick=()=>{const n=($("tname").value.trim()||String(S.title||"").trim()).slice(0,60);if(!n){$("tmsg").textContent="Type a name first.";return}
 const m=tourMap();m[n]=JSON.parse(JSON.stringify(S));
 try{localStorage.setItem("ptm2_t",JSON.stringify(m));tourSel(n);$("tmsg").textContent='Saved "'+n+'".'}catch(e){$("tmsg").textContent="Not enough browser storage. Use Save backup instead."}};
$("tLoad").onclick=()=>{const k=$("tsel").value,m=tourMap();if(!k||!m[k])return;
 S=Object.assign(JSON.parse(JSON.stringify(SAMPLE)),JSON.parse(JSON.stringify(m[k])));$("tname").value=k;init();$("tmsg").textContent='Opened "'+k+'".'};
$("tDel").onclick=e=>armed(e.target,"Delete",()=>{const k=$("tsel").value,m=tourMap();if(!k||!m[k])return;delete m[k];
 try{localStorage.setItem("ptm2_t",JSON.stringify(m))}catch(x){}tourSel();$("tmsg").textContent='Deleted "'+k+'".'});
tourSel();

(function(){
 const F=[["mode","Content","sel",[["table","Standings with points"],["slots","Slot list (names only)"]]],["cols","Columns","sel",[[2,"2 columns"],[1,"1 column"]]],["style","Row style","sel",[["bar","Bar"],["pill","Pill"],["glass","Glass"],["outline","Outline"]]],["rad","Corner radius (0-30)","num"],
  ["bg1","Background color 1","col"],["bg2","Background color 2","col"],["ang","Gradient angle (0-360)","num"],["head","Heading color","col"],["hfont","Heading font","sel",["Anton","Bebas Neue","Oswald","Teko"].map(x=>[x,x])],["ital","Italic heading","chk"],
  ["row","Row color","col"],["rowTx","Row text","col"],["acc","Slot / rank box","col"],["accTx","Box text","col"],["tot","Total box","col"],["totTx","Total text","col"],["txt","Other text","col"]];
 const pn=document.createElement("div");pn.className="panel";
 pn.innerHTML=`<h2>Theme builder</h2><div class="hint" style="margin:0 0 8px">Design your own look, then pick "★ Custom" as the Theme. Texts, teams and logo come from the other panels.</div>
 <div class="grid2" id="ctF"></div>
 <label>Background image (optional)</label><input type="file" id="ct_img" accept="image/*"><div class="grid2"><div><label>Image darkness %</label><input type="number" id="ct_dark" min="0" max="90"></div><div><label>&nbsp;</label><button class="btn full" id="ct_imgX" type="button" style="margin-top:0">Remove image</button></div></div>
 <h2 style="margin-top:16px">My themes</h2>
 <select id="ctSel" aria-label="Saved themes"></select>
 <div class="grid2" style="margin-top:8px"><button class="btn" id="ctLoad" type="button">Apply</button><button class="btn" id="ctDel" type="button">Delete</button></div>
 <label>Save current design as</label><input type="text" id="ctName" placeholder="e.g. Neon night v2" maxlength="40">
 <button class="btn p full" id="ctSave" type="button">Save theme</button>
 <div class="grid2"><button class="btn" id="ctExp" type="button">Export theme file</button><button class="btn" id="ctImp" type="button">Import theme file</button></div>
 <input type="file" id="ctFile" accept=".json,application/json" hidden><div class="hint" id="ctMsg" role="status"></div>`;
 document.querySelector(".ctrl").appendChild(pn);
 const box=pn.querySelector("#ctF");
 F.forEach(([k,l,t,o])=>{const d=document.createElement("div");if(t==="chk"){d.innerHTML=`<label>${l}</label><input type="checkbox" id="ct_${k}">`}else if(t==="sel"){d.innerHTML=`<label>${l}</label><select id="ct_${k}">${o.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join("")}</select>`}else d.innerHTML=`<label>${l}</label><input type="${t==="col"?"color":"number"}" id="ct_${k}">`;box.appendChild(d)});
 const g=id=>document.getElementById(id),msg=t=>g("ctMsg").textContent=t;
 const keys=F.map(x=>x[0]).concat(["dark"]);
 const lib=()=>{try{return JSON.parse(localStorage.getItem("ptm2_ct")||"{}")||{}}catch(e){return{}}};
 const putLib=m=>{try{localStorage.setItem("ptm2_ct",JSON.stringify(m));return true}catch(e){return false}};
 function sel(keep){const m=lib(),ks=Object.keys(m);g("ctSel").innerHTML=ks.map(k=>`<option>${esc(k)}</option>`).join("")||'<option value="">No saved themes</option>';if(keep&&m[keep])g("ctSel").value=keep}
 window.ctSync=function(){const c=ctClean(S.ct);keys.forEach(k=>{const e=g("ct_"+k);if(e.type==="checkbox")e.checked=!!c[k];else e.value=c[k]})};
 function use(c){S.ct=ctClean(c);S.theme="custom";g("theme").value="custom";ctSync();render()}
 keys.forEach(k=>{const e=g("ct_"+k);e.addEventListener("input",()=>{const c=ctClean(S.ct);c[k]=e.type==="checkbox"?(e.checked?1:0):e.value;S.ct=c;S.theme="custom";g("theme").value="custom";render()})});
 g("ct_img").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(im.naturalWidth*m);c.height=Math.round(im.naturalHeight*m);c.getContext("2d").drawImage(im,0,0,c.width,c.height);const o=ctClean(S.ct);o.bgImg=c.toDataURL("image/jpeg",.82);use(o)};im.onerror=()=>msg("Could not read that image.");im.src=r.result};r.readAsDataURL(f)});
 g("ct_imgX").onclick=()=>{const o=ctClean(S.ct);o.bgImg="";g("ct_img").value="";use(o)};
 g("ctSave").onclick=()=>{const n=g("ctName").value.trim().slice(0,40);if(!n){msg("Type a theme name first.");return}const m=lib();m[n]=ctClean(S.ct);if(putLib(m)){sel(n);msg('Saved "'+n+'".')}else msg("Not enough browser storage. Try a smaller background image, or use Export.")};
 g("ctLoad").onclick=()=>{const k=g("ctSel").value,m=lib();if(!k||!m[k])return;g("ctName").value=k;use(m[k]);msg('Applied "'+k+'".')};
 g("ctDel").onclick=e=>armed(e.target,"Delete",()=>{const k=g("ctSel").value,m=lib();if(!k||!m[k])return;delete m[k];putLib(m);sel();msg('Deleted "'+k+'".')});
 g("ctExp").onclick=()=>{const n=g("ctName").value.trim()||"my-theme";dlBlob(n.replace(/[^\w-]+/g,"_")+".theme.json","application/json",JSON.stringify({ptmTheme:1,name:n,cfg:ctClean(S.ct)}));msg("Theme file saved. Import it on any copy of this page.")};
 g("ctImp").onclick=()=>g("ctFile").click();
 g("ctFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=="object")throw 0;const c=d.cfg||d;if(typeof c!=="object")throw 0;if(d.name)g("ctName").value=String(d.name).slice(0,40);use(c);msg("Theme loaded. Press Save theme to keep it in My themes.")}catch(x){msg("That is not a valid theme file.")}e.target.value=""};r.readAsText(f)});
 sel();ctSync();
})();
init();
