import request from "supertest";
import app from "../app";
import { response } from "express";
import { text } from "node:stream/consumers";

describe("Pruebas CRUD Usuario", () => {

    //Registrar un usuario

    test("Debe de crearse un usuario", async () =>{
        const response = await request(app)
        .post("/user")
        .send({
            nombre:"William",
            email:"william@gmail.com"
        });

        expect(response.status).toBe(200);
   
    expect(response.body).toHaveProperty(
        "mensaje",
        "Usuario creado"
    );

 });

//Prueba unitaria para GET

test("Listar los usuarios", async () => {
    const response = await request(app)
    .get("/user/leer");

    expect(response.status).toBe(200);

    expect(Array.isArray(response.body)).toBe(true);
})

});