// A small metadata registry implemented with ordinary TypeScript data structures.
type MetadataTarget = object;
type MetadataProperty = string | symbol | undefined;

const metadata = new WeakMap<MetadataTarget, Map<MetadataProperty, Map<string, unknown>>>();

function defineMetadata(
    key: string,
    value: unknown,
    target: MetadataTarget,
    propertyKey?: MetadataProperty,
): void {
    let properties = metadata.get(target);
    if (!properties) {
        properties = new Map();
        metadata.set(target, properties);
    }

    let values = properties.get(propertyKey);
    if (!values) {
        values = new Map();
        properties.set(propertyKey, values);
    }
    values.set(key, value);
}

function getMetadata<T>(
    key: string,
    target: MetadataTarget,
    propertyKey?: MetadataProperty,
): T | undefined {
    return metadata.get(target)?.get(propertyKey)?.get(key) as T | undefined;
}

// Each decorator stores metadata in the registry above.
function describeClass(description: string): ClassDecorator {
    return (target) => defineMetadata("description", description, target);
}

function describeProperty(description: string): PropertyDecorator {
    return (target, propertyKey) =>
        defineMetadata("description", description, target, propertyKey);
}

function describeMethod(description: string): MethodDecorator {
    return (target, propertyKey) =>
        defineMetadata("description", description, target, propertyKey);
}

function describeParameter(description: string): ParameterDecorator {
    return (target, propertyKey, parameterIndex) => {
        const descriptions: string[] =
            getMetadata<string[]>("parameters", target, propertyKey!) ?? [];
        descriptions[parameterIndex] = description;
        defineMetadata("parameters", descriptions, target, propertyKey!);
    };
}

@describeClass("A customer record")
class Customer {
    @describeProperty("The customer's display name")
    name = "Asha";

    @describeMethod("Greets the customer")
    greet(@describeParameter("Name to greet") name: string): string {
        return `Hello, ${name}!`;
    }
}

const prototype = Customer.prototype;
console.log("Class metadata:", getMetadata("description", Customer));
console.log("Property metadata:", getMetadata("description", prototype, "name"));
console.log("Method metadata:", getMetadata("description", prototype, "greet"));
console.log("Parameter metadata:", getMetadata("parameters", prototype, "greet"));

