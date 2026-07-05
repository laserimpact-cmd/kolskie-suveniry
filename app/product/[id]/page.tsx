import { supabase } from "@/lib/supabase"

export default async function ProductPage({ params }: any) {
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("id", params.id)
    .single()

  if (!data) return <div>Товар не найден</div>

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <p className="text-xl mt-2">{data.price} ₽</p>
    </div>
  )
}