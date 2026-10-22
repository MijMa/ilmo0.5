import { prisma } from "../../lib/initprisma.js"
import { FormUpdateTypes } from "../../validation/form.schema.js";
import { AppError } from '../../util/errorHandler/errors.js';


export const getFormById = async (id: string) => {
  const form = await prisma.form.findUnique({ where: { id } });
  if (!form) throw new AppError(404, 'Form not found');
  return form;
};

//note, no async call since only a await is needed on server side,
// if this had multiple async calls, I'd need to wait for the first one for the second
export const updateForm = (formData: FormUpdateTypes) => {
  const { id, ...form } = formData;

  const updatedForm = prisma.form.update({
    where: { id },
    data: form
  });
  return updatedForm;
}