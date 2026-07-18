import { motion } from "framer-motion";

const stats = [

  {

    number:"6+",

    label:"Projects"

  },

  {

    number:"5+",

    label:"Live AI Apps"

  },

  {

    number:"2026",

    label:"Graduate"

  }

];

function Stats(){

  return(

    <motion.div

      initial={{ opacity:0,y:40 }}

      animate={{ opacity:1,y:0 }}

      transition={{ delay:.8 }}

      className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-12"

    >

      {

        stats.map((item)=>(

          <div

            key={item.label}

            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-6"

          >

            <h2 className="text-2xl sm:text-3xl font-bold text-purple-400">

              {item.number}

            </h2>

            <p className="text-gray-400 mt-2">

              {item.label}

            </p>

          </div>

        ))

      }

    </motion.div>

  )

}

export default Stats;