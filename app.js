const { createApp, ref, reactive } = Vue;

const app = createApp({
    setup() {
        // dados dinamicos
        const profile = reactive({
            name: 'Eduardo Lima de Oliveira',
            role: 'Analista de Sistemas Especialista em UI',
            currentStudy: 'estudante de pós-graduação em Front-end',
            experienceSince: 2012,
            image: 'perfil.jpg'
        });

        // historico academico
        const education = ref([
            {
                course: 'Pós-graduação em Front-end',
                institution: 'Instituição Atual'
            },
            {
                course: 'Pós-graduação em Gestão de TI',
                institution: 'Faculdade Anhanguera Facnet'
            }
        ]);

        const company = reactive({
            name: 'JCML Soluções',
            url: 'http://www.jcmlsolucoes.com.br'
        });

        return {
            profile,
            education,
            company
        };
    }
});

app.mount('#app');
