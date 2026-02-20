const { createApp } = Vue

createApp({
  data() {
    return {
      Show: false,
      Clothes: {},
      searchQuery: '',
    }
  },
  mounted() {
    window.addEventListener("message", this.Message);
    window.addEventListener("keydown", this.onKeypress);
  },
  destroyed() {
    window.removeEventListener("message");
    window.removeEventListener('keydown');
  },
  computed: {
    Filtered() {
      let filtered = this.Clothes;
      if (this.searchQuery.trim()) {
        filtered = filtered.filter(Cloth => Cloth.Label.toLowerCase().includes(this.searchQuery.toLowerCase()));
      }
      return filtered;
    }
  },
  methods: {
    Message(event) {
      switch(event.data.type) {
        case "Open":
          this.Show = true
          this.Clothes = event.data.Clothes

          break;

        case "Close":
          this.Close()
          break;
      }
    },
    EjecuteCommand(Command) {
        fetch(`https://${GetParentResourceName()}/EjecuteCommand`, {
          method: 'POST',
          body: JSON.stringify({
            Command,
          })
        }).then(resp => resp.json()).then(resp => {
    
        }).catch(function(error) {
          // console.warn(error);
        })
    },
    onKeypress(event) {
      if (event.key === "Escape" || event.key === "esc") {
        this.Close()
      }
    },
    Close() {
      this.Show = false
      fetch(`https://${GetParentResourceName()}/Close`, {
        method: 'POST',
      }).then(resp => resp.json()).then(resp => {
    
      }).catch(function(error) {
        // console.warn(error);
      })
    },
  },
}).mount('#app')