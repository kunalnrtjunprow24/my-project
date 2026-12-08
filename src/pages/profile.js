export function homepoage(){
    doucument.querySelector('#app').innerHTML =`
<h1 class="text-3xl font-bold">หน้าแรก</h1>
<p class="mt-2 text-slate-600">ยินดีต้อนรับ</p>
<a href="#/admin"
class="mt-6 inline-block rounded-lg bg-sky-700
px-6 py-3 font-semibold text-white
hover:bg-sky-800">
ไปหน้าแอดมิน
</a>
`
}
