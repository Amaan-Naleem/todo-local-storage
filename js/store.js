const store = (() =>{
    const KEYS  = {
        tasks:"todo.v1.tasks",
        theme:"todo.v1.theme",
    };

    function read(key,fallback){
        try {
            const raw = localStorage.getItem(key);
            return raw === null?fallback:JSON.parse(raw);
        } catch  {
            return fallback;
            
        }
    }

    function write(key,value){
        try {
            localStorage.setItem(key,JSON.stringify(value));
            return true;
        } catch  {
            return false;
            
        }
    }

    return{
        KEYS,

        loadTasks:()=>{
            const dta = read(KEYS.tasks,[]);
            return Array.isArray(dta)?dta:[];
        },

        saveTasks:(tasks)=> write(KEYS.tasks,tasks),

        loadTheme:()=> read(KEYS.theme,null),
        saveTheme:(theme) => write(KEYS.theme,theme),

    };
})();