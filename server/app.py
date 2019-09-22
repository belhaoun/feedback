from flask import Flask
from flask import request
from pymongo import MongoClient
from bson.json_util import dumps
import json
from flask_cors import CORS
from bson.objectid import ObjectId
import re

client = MongoClient('localhost:27017')
db = client.local

app = Flask(__name__)
CORS(app)

@app.route("/products", methods = ['GET'])
def products():
    try:
        products = db['products'].find()
        return dumps(products)
    except Exception, e:
        return dumps({'error' : str(e)})

@app.route("/searchproduct", methods = ['POST'])
def searchProduct():
    try:
        text = request.json['text']
        rgx = re.compile('.*'+text+'.*', re.IGNORECASE) 
        products = db.products.find({"name": rgx})
        return dumps(products)
    except Exception, e:
        return dumps({'error' : str(e)})

@app.route("/signin", methods = ['POST'])
def signIn():
    try:
        user = request.json['user']
        email = user['email']
        password = user['password']
        userBD = db.users.find_one({'email' : email })
        if userBD :
            if password == userBD['password'] :
                return dumps(userBD)
            else : 
                error = "error password !!"
                return dumps({ "error": error }), 401
        else :
            error = "user not found !!"
            return dumps({ "error": error }), 401
    except Exception, e:
        return dumps({'error' : str(e)})


@app.route("/signup", methods = ['POST'])
def signUp():
    try:
        user = request.json['user']
        lastName = user['lastName']
        firstName = user['firstName']
        email = user['email']
        password = user['password']
        userEmail = db.users.find_one({'email' : email })
        if userEmail :
            error = "This email is already taken !!"
            return dumps({ "error": error }), 401
        objectIdUser = db.users.insert({'lastName': lastName, 'firstName': firstName, 'email': email, 'password': password})
        userData = db.users.find_one({"_id": objectIdUser})
        return dumps(userData)
    except Exception, e:
        return dumps({'error' : str(e)})

@app.route("/product/<id>", methods = ['GET'])
def getProduct(id):
    try:
        product = db.products.find_one({"_id": ObjectId(id)})
        return dumps(product)
    except Exception, e:
        return dumps({'error' : str(e)})

@app.route("/product", methods = ['POST'])
def addProduct():
    try:
        product = request.json['product']
        _name = product['name']
        _description = product['description']
        _image = product['image']
        objectIdProduct = db.products.insert({'name': _name, 'description': _description, 'image': _image })
        result = db.products.find_one({"_id": objectIdProduct})
        return dumps(result)
    except Exception, e:
        return dumps({'error' : str(e)})

@app.route("/product/<id>", methods = ['DELETE'])
def deleteProduct(id):
    try:
        db.products.delete_one({'_id': ObjectId(id)})
        products = db.products.find()
        return dumps(products)
    except Exception, e:
        return dumps({'error' : str(e)})

@app.route("/comments/<idProduct>", methods = ['GET'])
def getComments(idProduct):
    try:
        comments = db.comments.find({
            "idProduct" : idProduct
        })
        return dumps(comments)
    except Exception, e:
        return dumps({'error' : str(e)})


@app.route("/comment", methods = ['POST'])
def addComment():
    try:
        comment = request.json['comment']
        _idProduct = comment['idProduct']
        _text = comment['text']
        idUser = comment['idUser']
        nameUser = comment['nameUser']
        countLike = 0
        creationDate = comment['creationDate']
        objectIdComment = db.comments.insert({'idProduct': _idProduct, 'text': _text, 'idUser': idUser, 'nameUser': nameUser, 'creationDate': creationDate, 'countLike': countLike})
        result = db.comments.find_one({"_id": objectIdComment})
        return dumps(result)
    except Exception, e:
        return dumps({'error' : str(e)})
