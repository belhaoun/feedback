from flask import Flask
from flask import request
from pymongo import MongoClient
from bson.json_util import dumps
import json
from flask_cors import CORS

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