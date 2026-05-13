// import { createClient } from "@supabase/supabase-js";

// const supabase=createClient("https://vrzukkjcjlsdyibdrqym.supabase.co",process.env.REACT_APP_SUPABASE_KEY);

// export default supabase;

import { createClient } from "@supabase/supabase-js";

console.log("KEY:", process.env.REACT_APP_SUPABASE_KEY); 

const supabase = createClient(
  "https://vrzukkjcjlsdyibdrqym.supabase.co",
  process.env.REACT_APP_SUPABASE_KEY
);

export default supabase;