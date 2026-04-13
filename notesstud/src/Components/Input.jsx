
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

function Input({ onAdd, editItem }) {
  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    if (editItem) {
      setValue("title", editItem.title);
      setValue("note", editItem.note);
    } else {
      reset();
    }
  }, [editItem, setValue, reset]);

  const onSubmit = (data) => {
    onAdd(data);
    reset();
  };

  return (
    <div className="bg-sky-200 py-15 fixed w-screen bottom-0">
      <form onSubmit={handleSubmit(onSubmit)} className="flex justify-center gap-5">
        <input {...register("title")} placeholder="Add title" className="border-2 p-3" required />
        <input {...register("note")} placeholder="Add note" className="border-2 p-3 w-150" required />
        <button type="submit" className="border-2 p-3">
          {editItem ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  )
}

export default Input
