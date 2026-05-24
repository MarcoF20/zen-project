import Image from "next/image"
import { teachers, initials } from "../lib/placeholder-data";
import {fetchData} from '@/app/ui/lib/utils'

export default async function Teachers() {
  const API_URL = "http://localhost:1337";

  async function getTeachers() {
  const res = await fetch(
    `${API_URL}/api/teacher?populate[section][on][teacher.teacher-data][populate][photo]=true`
  );

  if (!res.ok) {
    throw new Error("Error fetching teachers");
  }

  const json = await res.json();

  return json.data.section.map((teacher) => ({
    id: teacher.id,
    name: teacher.name,
    role: teacher.role,
    specialty: teacher.specialty,
    photo: buildImageUrl(teacher.photo)
  }));
}

function buildImageUrl(photo) {
  if (!photo) return null;

  // prioridad: medium → small → original
  const formats = photo.formats;

  const url =
    formats?.medium?.url ||
    formats?.small?.url ||
    photo.url;

  return url ? `http://localhost:1337${url}` : null;
}
  // const BASE_URL = 'http://localhost:1337'
  // const TEACHER_ENDPOINT = '/api/teacher?populate[photo]=true'
  // const { data } = await fetchData(BASE_URL + TEACHER_ENDPOINT)
  // const teacher = {
  //   id: data.id,
  //   name: data.name,
  //   role: data.role,
  //   specialty: data.specialty,
  //   photo: BASE_URL + data.photo.url
  // }
  // console.log(teacher)
  const teachers = await getTeachers()
  return (
    <section id="maestros" className="py-16 px-6 md:px-16 border-b border-stone-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="text-2xl font-medium text-stone-900">
            Conoce a nuestros maestros
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="border border-stone-100 rounded-2xl overflow-hidden hover:border-stone-300 transition-colors"
            >
              <div className="h-100 bg-stone-50 flex items-center justify-center">
                {teacher.photo ? (
                  <img
                    src={`${teacher.photo}?auto=format&fit=crop&w=400&q=80`}
                    alt={teacher.name}
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 text-sm font-medium">
                    {initials(teacher.name)}
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="text-sm font-medium text-stone-900">
                  {teacher.name}
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  {teacher.role}
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae ipsa corporis magni voluptates minima dolore ipsam maiores vel dolores, accusamus enim dolorem fugit rerum suscipit minus quas officiis. Veritatis, iusto.
                </p>

                <div className="flex flex-wrap gap-1 mt-3">
                  {teacher.specialty.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 border border-stone-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}