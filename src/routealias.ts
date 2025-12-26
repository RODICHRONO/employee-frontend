export const routesAlias = {
    home: '/',
    login:'login',
    register:'register',

    personels:{
        home: "ressources-humaines",
        employees:{
            home: 'employees',
            ajouter:{
                home:'add',
            },
            editer:{
                home: 'edit'
            },
            index:{
                home: 'index'
            },
        },
        presences:{
            home: 'presences',
            ajouter:{
                home:'add',
            },
            editer:{
                home: 'edit'
            },
            index:{
                home: 'index'
            },
        },
    },

    parametres:{
        home: "donnees_parametrages",
        inventors:{
            home: 'inventors',
            type_locales:{
                home:'type_locales',
                ajouter:{
                    home:'add',
                },
                editer:{
                    home: 'edit'
                },
            },
        }, 
        personels:{
            home: "personnels",
            postes:{
                home: 'postes',
                ajouter:{
                    home:'add',
                },
                editer:{
                    home: 'edit'
                },
                index:{
                    home: 'index'
                },
            },
            departements:{
                home: 'departements',
                ajouter:{
                    home:'add',
                },
                editer:{
                    home: 'edit'
                },
                index:{
                    home: 'index'
                },
            },
        },
    },

    super_administration:{
        home: "super_administrations",
        organisations:{
            home: 'organisations',
            ajouter:{
                home:'add',
            },
            editer:{
                home: 'edit/:id_employee'
            },
            index:{
                home: '/:id_employee'
            },
        },  
    },
    administration:{
        home: "/administrations",
        users:{
            home: 'users',
            ajouter:{
                home:'add',
            },
        },  
    },

    custom_pass: 'custom_password',
    setPasswordConfirm: 'setpasswordconfirm',
    forgetpassword: 'forget-password',
    resetpassword: 'reset-password',
    
}