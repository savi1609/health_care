export const generateSlots = (start, end) => {
  const slots = [];
  for (let i = start; i < end; i++) {
    slots.push(i);
  }
  return slots;
};