import { supabase } from '../client';

export async function listCreators() {
const { data, error } = await supabase.from('creators').select('*');
if (error) throw error;
return data;
}

export async function getCreator(id) {
const { data, error } = await supabase
.from('creators')
.select('*')
.eq('id', id)
.single();
if (error) throw error;
return data;
}

export async function createCreator(payload) {
const { data, error } = await supabase
.from('creators')
.insert([payload])
.select()
.single();
if (error) throw error;
return data;
}

export async function updateCreator(id, updates) {
const { data, error } = await supabase
.from('creators')
.update(updates)
.eq('id', id)
.select()
.single();
if (error) throw error;
return data;
}

export async function deleteCreator(id) {
const { error } = await supabase
.from('creators')
.delete()
.eq('id', id);
if (error) throw error;
}